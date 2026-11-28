class Container {
  constructor() {
    this.providers = new Map(); // name -> { factory, singleton }
    this.instances = new Map(); // кэш синглтонов
  }

  // Каждый раз создаёт новый экземпляр
  register(name, factory) {
    this.providers.set(name, { factory, singleton: false });
    return this;
  }

  // Создаётся один раз и переиспользуется
  singleton(name, factory) {
    this.providers.set(name, { factory, singleton: true });
    return this;
  }

  // Готовое значение (конфиг, объект и т.д.)
  value(name, value) {
    this.instances.set(name, value);
    this.providers.set(name, { factory: () => value, singleton: true });
    return this;
  }

  resolve(name) {
    if (this.instances.has(name)) return this.instances.get(name);

    const provider = this.providers.get(name);
    if (!provider) throw new Error(`Зависимость "${name}" не зарегистрирована`);

    // factory получает контейнер и сам берёт, что ему нужно
    const instance = provider.factory(this);
    if (provider.singleton) this.instances.set(name, instance);
    return instance;
  }
}

module.exports = { Container };

// ---------- Пример ----------
if (require.main === module) {
  const c = new Container();

  c.value('config', { dbUrl: 'postgres://localhost/app' });

  c.singleton('db', (c) => ({
    query: (sql) => console.log(`[${c.resolve('config').dbUrl}] ${sql}`),
  }));

  c.singleton('userRepo', (c) => ({
    findAll: () => c.resolve('db').query('SELECT * FROM users'),
  }));

  c.register('userService', (c) => ({
    list: () => c.resolve('userRepo').findAll(),
  }));

  c.resolve('userService').list();
  console.log(c.resolve('db') === c.resolve('db')); // true (singleton)
  console.log(c.resolve('userService') === c.resolve('userService')); // false
}