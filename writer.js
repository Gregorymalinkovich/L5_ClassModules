import Author from "./author.js";

export default class Writer extends Author {
  _isAwardWinner;
  constructor(name = "Unknown Writer", birthYear = 1975, isAlive = true, isAwardWinner = false) {
    super(name, birthYear, isAlive);
    this._isAwardWinner = Boolean(isAwardWinner);
  }
  get isAwardWinner() {
    this._ensureNotDeleted();
    return this._isAwardWinner;
  }
  set isAwardWinner(v) {
    this._ensureNotDeleted();
    this._isAwardWinner = Boolean(v);
  }
  show() {
    this._ensureNotDeleted();
    console.log("Writer:", {
      name: this._name,
      birthYear: this._birthYear,
      isAlive: this._isAlive,
      drafts: this._drafts ?? 0,
      isAwardWinner: this._isAwardWinner,
    });
  }
  copy() {
    this._ensureNotDeleted();
    return this;
  }
  delete() {
    this._ensureNotDeleted();
    this._isAwardWinner = undefined;
    super.delete();
  }
  static clone(writerInstance) {
    if (!(writerInstance instanceof Writer)) throw new TypeError("Аргумент должен быть экземпляром Writer");
    const w = new Writer(writerInstance._name, writerInstance._birthYear, writerInstance._isAlive, writerInstance._isAwardWinner);
    if (writerInstance._drafts !== undefined) w._drafts = writerInstance._drafts;
    return w;
  }
}
