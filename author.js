export default class Author {
  _name;
  _birthYear;
  _isAlive;
  _deleted = false;
  #writeDraft() {
    if (!this._drafts) this._drafts = 0;
    this._drafts += 1;
    return this._drafts;
  }
  constructor(name = "Unknown", birthYear = 1970, isAlive = true) {
    this._name = name;
    this._birthYear = birthYear;
    this._isAlive = Boolean(isAlive);
    this.#writeDraft();
  }
  _ensureNotDeleted() {
    if (this._deleted) throw new Error("Этот экземпляр был удалён и больше недоступен.");
  }
  get name() {
    this._ensureNotDeleted();
    return this._name;
  }
  set name(v) {
    this._ensureNotDeleted();
    if (typeof v !== "string") throw new TypeError("name должен быть строкой");
    this._name = v;
  }
  get birthYear() {
    this._ensureNotDeleted();
    return this._birthYear;
  }
  set birthYear(v) {
    this._ensureNotDeleted();
    if (typeof v !== "number" || !Number.isFinite(v)) throw new TypeError("birthYear должен быть числом");
    this._birthYear = v;
  }
  get isAlive() {
    this._ensureNotDeleted();
    return this._isAlive;
  }
  set isAlive(v) {
    this._ensureNotDeleted();
    this._isAlive = Boolean(v);
  }
  show() {
    this._ensureNotDeleted();
    console.log("Author:", {
      name: this._name,
      birthYear: this._birthYear,
      isAlive: this._isAlive,
      drafts: this._drafts ?? 0,
    });
  }
  delete() {
    this._ensureNotDeleted();
    this._deleted = true;
    this._name = undefined;
    this._birthYear = undefined;
    this._isAlive = undefined;
    this._drafts = undefined;
    Object.freeze(this);
  }
  copy() {
    this._ensureNotDeleted();
    return this;
  }
  static clone(authorInstance) {
    if (!(authorInstance instanceof Author)) throw new TypeError("Аргумент должен быть экземпляром Author");
    const a = new Author(authorInstance._name, authorInstance._birthYear, authorInstance._isAlive);
    if (authorInstance._drafts !== undefined) a._drafts = authorInstance._drafts;
    return a;
  }
}
