export class ContextRepository {
  constructor(adapter, validate) {
    this.adapter = adapter;
    this.validate = validate;
  }
  load(context) {
    const s = this.adapter.load(context);
    if (!this.validate(s)) throw Error('Estado corrupto; no se sobrescribirá');
    return s;
  }
  save(s, revision) {
    return this.adapter.save(s, revision, this.validate);
  }
}
export class CollectionRepository {
  constructor(store, key) {
    this.store = store;
    this.key = key;
  }
  all() {
    return this.store.state[this.key];
  }
  find(id) {
    return this.all().find((x) => x.id === id);
  }
}
export class TransactionRepository extends CollectionRepository {
  constructor(s) {
    super(s, 'transactions');
  }
}
export class CategoryRepository extends CollectionRepository {
  constructor(s) {
    super(s, 'categories');
  }
}
export class PaymentRepository extends CollectionRepository {
  constructor(s) {
    super(s, 'paymentMethods');
  }
}
export class SettingsRepository {
  constructor(s) {
    this.store = s;
  }
  get() {
    return this.store.state.settings;
  }
}
export class DemoRepository {
  constructor(repo) {
    this.repo = repo;
  }
  load() {
    return this.repo.load('demo');
  }
}
