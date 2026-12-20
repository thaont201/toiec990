// Kiểm thử Part 5: kiến thức theo chủ đề (grammar.js), bài tập mẫu và bài test.
// Chạy: REPO=/đường/dẫn/repo node tests/test_grammar.js
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const REPO = process.env.REPO || require('path').resolve(__dirname, '..');

function load(withGrammar){
  const els = {};
  const mk = id => ({id, style: {}, hidden: false, value: '', innerHTML: '', textContent: '', setAttribute(){}, getAttribute(){ return null; }, querySelectorAll(){ return []; }, classList: {add(){}, remove(){}, toggle(){}}});
  const getEl = id => els[id] || (els[id] = mk(id));
  const sb = {console, Math, Date, JSON, Set, Map, Object, Array, String, Number, RegExp, Promise, setTimeout, clearTimeout, setInterval, clearInterval,
    document: {getElementById: getEl, querySelectorAll: () => [0, 1, 2, 3].map(() => ({classList: {add(){}, toggle(){}}, textContent: '', disabled: false})),
               createElement: () => mk('t'), addEventListener(){}, body: mk('b'), documentElement: mk('h'), createTreeWalker: () => ({nextNode: () => false})},
    localStorage: {getItem: () => null, setItem(){}, removeItem(){}}, MutationObserver: class { observe(){} disconnect(){} takeRecords(){ return []; } },
    NodeFilter: {SHOW_TEXT: 4}, alert(){}, confirm(){ return true; },
    speechSynthesis: {cancel(){}, speak(){}, getVoices: () => []}, SpeechSynthesisUtterance: class { constructor(t){ this.text = t; } },
    URL: {createObjectURL(){}}, Blob: class {}, FileReader: class {}, fetch: () => Promise.reject(new Error('offline'))};
  sb.window = sb; sb.window.scrollTo = () => {}; sb.window.addEventListener = () => {};
  const ctx = vm.createContext(sb);
  vm.runInContext(fs.readFileSync(REPO + '/vocab.js', 'utf8'), ctx);
  if (withGrammar) vm.runInContext(fs.readFileSync(REPO + '/grammar.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(REPO + '/index.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1], ctx);
  return {run: c => vm.runInContext(c, ctx), app: () => getEl('app').innerHTML};
}

let passed = 0;
const check = (name, fn) => {
  try { fn(); passed++; console.log('ok   ' + name); }
  catch (e) { console.log('FAIL ' + name + '\n     ' + e.message); process.exitCode = 1; }
};
const {run, app} = load(true);

check('dữ liệu: 16 chủ đề, mỗi chủ đề có kiến thức, 3 bài mẫu, 10 câu hợp lệ', () => {
  const T = run('G_TOPICS');
  assert.strictEqual(T.length, 16);
  const titles = T.map(t => t.title);
  ['Câu điều kiện', 'Cấu trúc so sánh', 'Đại từ', 'Danh từ', 'Động từ nguyên mẫu', 'Động từ nguyên mẫu có to', 'Giới từ', 'Liên từ',
   'Phân từ và Cấu trúc phân từ', 'Thì', 'Tính từ', 'Trạng từ', 'Câu hỏi ngữ pháp', 'Câu hỏi từ loại', 'Câu hỏi từ vựng']
    .forEach(n => assert.ok(titles.includes(n), 'thiếu ' + n));
  assert.ok(titles.some(n => n.startsWith('Thể')));
  T.forEach(t => {
    assert.ok(t.intro && t.sec.length && t.tips.length, t.id);
    assert.strictEqual(t.samples.length, 3, t.id);
    t.samples.forEach(x => { assert.strictEqual(x[1].length, 4); assert.ok(x[2] >= 0 && x[2] < 4 && x[3]); });
    assert.strictEqual(t.qs.length, 10, t.id);
    t.qs.forEach(x => { assert.strictEqual(x[1].length, 4); assert.strictEqual(new Set(x[1]).size, 4); assert.ok(x[0].includes('___') && x[2]); });
  });
});

check('trang Part 5: tab Kiến thức liệt kê đủ chủ đề, tab Bài test có các bài', () => {
  run(`S = clone(DEFAULT); buildVocab(); gtab = 'learn'; route('grammar');`);
  assert.ok(app().includes('Kiến thức + bài tập mẫu'));
  assert.ok(app().includes('Câu điều kiện') && app().includes('Câu hỏi từ vựng'));
  run(`setGtab('test')`);
  ['Test nhanh', 'Test ngữ pháp', 'Test Part 5 đầy đủ', 'Bài test theo chủ đề', 'Ôn câu đã sai'].forEach(s => assert.ok(app().includes(s), s));
  assert.ok(!/undefined|NaN/.test(app()));
});

check('mở từng chủ đề: có kiến thức, mẹo, bài tập mẫu và đáp án', () => {
  run('G_TOPICS').forEach(t => {
    run(`openTopic('${t.id}')`);
    const h = app();
    assert.ok(h.includes('Kiến thức') && h.includes('Mẹo làm bài') && h.includes('Bài tập mẫu') && h.includes('Xem đáp án'), t.id);
    assert.ok(!/undefined|NaN/.test(h), t.id);
  });
  assert.strictEqual(run('currentRoute'), 'gtopic');
});

check('luyện tập chủ đề: hiện giải thích, ghi thống kê theo dạng câu, quay về chủ đề', () => {
  run(`S = clone(DEFAULT); S.settings.scroll = false; buildVocab(); topicPractice('conditional');`);
  assert.strictEqual(run('Q.qs.length'), 10);
  assert.strictEqual(run('Q.mock'), false);
  run('pick(Q.qs[0].a)');
  assert.ok(run("document.getElementById('exp').innerHTML").includes('Chính xác!'));
  assert.strictEqual(run(`gTopicStats(topicById('conditional')).done`), 1);
  assert.ok(Object.values(run('S.qstats')).some(s => s.t === 'câu điều kiện' && s.p === 5));
  run('Q.i = Q.qs.length; finishQ(); route(Q.back)');
  assert.ok(app().includes('Câu điều kiện') && app().includes('Bài tập mẫu'));
});

check('bài test chủ đề và test tổng hợp: có giờ, chấm khi nộp, lưu lịch sử', () => {
  run(`S = clone(DEFAULT); S.settings.scroll = false; buildVocab(); topicTest('tense');`);
  assert.strictEqual(run('Q.mock'), true);
  assert.strictEqual(run('Q.qs.length'), 10);
  run('pick(Q.qs[0].a); Q.i = Q.qs.length; finishQ();');
  assert.strictEqual(run('S.history[0].name'), 'Bài test · Thì');
  for (const [k, n] of [['quick', 10], ['grammar', 20], ['full', 30]]) {
    run(`p5Test('${k}')`);
    assert.strictEqual(run('Q.qs.length'), n, k);
    assert.strictEqual(run('Q.mock'), true, k);
  }
  run(`p5Test('grammar')`);
  assert.ok(run(`Q.qs.every(q => topicById(q.topic) && topicById(q.topic).kind === 'grammar')`));
  run(`stopTimer(); gtab = 'test'; route('grammar')`);
  assert.ok(app().includes('Kết quả gần đây') && app().includes('Thì'));
});

check('câu chủ đề nằm trong ngân hàng Part 5; ôn câu sai lấy đúng câu đã sai', () => {
  run(`S = clone(DEFAULT); S.settings.scroll = false; buildVocab();`);
  assert.ok(run('poolFor(5).length') >= 160 + run('GRAMMAR.length'));
  run(`topicPractice('noun'); pick((Q.qs[0].a + 1) % 4);`);
  assert.strictEqual(run('p5Wrong().length'), 1);
  run('p5Retry()');
  assert.strictEqual(run('Q.qs.length'), 1);
});

check('thiếu grammar.js: trang Part 5 vẫn mở và báo rõ', () => {
  const b = load(false);
  b.run(`route('grammar')`);
  assert.ok(b.app().includes('grammar.js'));
  b.run('grammarQuiz()');
  assert.ok(b.run('Q.qs.length') > 0);
});

console.log(`\n${passed} kiểm thử Part 5 đạt`);
