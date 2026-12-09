/* Checks the refactoring lab: every model answer compiles, and where the original compiles too,
   the model prints exactly what the original prints (behaviour preserved). */
var fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
var D = require('../src/data-refactor.js'), R = D.REFACTOR, fail = 0;
function ok(c, m) { if (!c) { console.log('FAIL', m); fail++; } else console.log('ok  ', m); }

ok(R.length >= 14, 'has the past-paper snippets (' + R.length + ')');
ok(D.RF_TECH.length === 5, 'the technique list is the five in the syllabus');
R.forEach(function (r) {
  ok(r.needs.length > 0 && r.model && r.code && r.src, r.id + ' has code, needs and a model');
  if (!r.out) r.needs.forEach(function (n) { if (D.RF_TECH.indexOf(n[0]) < 0) { console.log('FAIL', r.id, 'technique outside the syllabus:', n[0]); fail++; } });
});

var hasJava = false; try { cp.execSync('javac -version', { stdio: 'ignore' }); hasJava = true; } catch (e) { }
function noPublic(s) { return s.replace(/^public (abstract )?class/gm, '$1class'); }
function build(src, driver) {
  var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rf-'));
  fs.writeFileSync(path.join(dir, 'M.java'), noPublic(src) + '\npublic class Main { public static void main(String[] args) {\n' + driver + '\n} }\n');
  var main = fs.readFileSync(path.join(dir, 'M.java'), 'utf8').replace('public class Main', 'class Main'); fs.writeFileSync(path.join(dir, 'M.java'), main);
  cp.execSync('javac -d "' + dir + '" "' + path.join(dir, 'M.java') + '"', { stdio: 'pipe' });
  return String(cp.execSync('java -cp "' + dir + '" Main', { stdio: 'pipe' }));
}
/* [id, driver for the original, driver for the model] */
var SAME = [
  ['w1', 'Result r = new Result(); r.show(50, 60, 70); r.show(10, 20, 30); r.show(40, 40, 40); r.show(39, 40, 41);', 'Result r = new Result(); r.show(50, 60, 70); r.show(10, 20, 30); r.show(40, 40, 40); r.show(39, 40, 41);'],
  ['w2', 'Voter v = new Voter(); for (int a = 15; a <= 20; a++) System.out.println(a + " " + v.canVote(a));', 'Voter v = new Voter(); for (int a = 15; a <= 20; a++) System.out.println(a + " " + v.canVote(a));'],
  ['w3', 'Cinema c = new Cinema(); c.enter(20, true, false); c.enter(17, true, false); c.enter(30, false, false); c.enter(30, true, true);', 'Cinema c = new Cinema(); c.enter(20, true, false); c.enter(17, true, false); c.enter(30, false, false); c.enter(30, true, true);'],
  ['w4', 'double[][] t = {{30000, 10}, {50000, 0}, {60000, 20}, {100000, 5}}; for (double[] r : t) System.out.println(new Employee(r[0], r[1]).netSalary());', 'double[][] t = {{30000, 10}, {50000, 0}, {60000, 20}, {100000, 5}}; for (double[] r : t) System.out.println(new Employee(r[0], r[1]).netSalary());'],
  ['w5', 'Student s = new Student("Amina", "12 Lake Road", "Dhaka"); s.print(); System.out.println(s.fullAddress());', 'Student s = new Student("Amina", "12 Lake Road", "Dhaka"); s.print(); System.out.println(s.fullAddress());'],

  ['r262', 'Y y = new Y(); y.A(100, 2); y.A(6000, 1); y.A(0, 0); y.A(2500, 2);', 'OrderProcessor y = new OrderProcessor(); y.processOrder(100, 2); y.processOrder(6000, 1); y.processOrder(0, 0); y.processOrder(2500, 2);'],
  ['r261', 'new A().X(0); new A().X(1); new A().X(6); new A().X(10);', 'new MathReport().printReport(0); new MathReport().printReport(1); new MathReport().printReport(6); new MathReport().printReport(10);'],
  ['r253', 'new A(1); new A(2); new A(10); new A(50); new B(7, 2); new B(100, 3);', 'new PrimeSumCalculator(1); new PrimeSumCalculator(2); new PrimeSumCalculator(10); new PrimeSumCalculator(50); new Division(7, 2); new Division(100, 3);'],
  ['r252', 'new X("Chess", 12); new X("Duel", 1); new X("Pairs", 6); new X("None", 0); for (int k = 0; k <= 7; k++) new Y("Cup", k).m();', 'new Sport("Chess", 12); new Sport("Duel", 1); new Sport("Pairs", 6); new Sport("None", 0); for (int k = 0; k <= 7; k++) new Tournament("Cup", k).printMatchCount();'],
  ['r243', 'A a = new A("Film", 5.5); a.f1(); System.out.println(a.f2(3)); a.f3(5); a.f3(2); B b = new B("Scare", 2.5); b.f1(); System.out.println(b.f2(4)); b.f3(3);', 'ComedyMovie a = new ComedyMovie("Film", 5.5); a.printDetails(); System.out.println(a.totalPrice(3)); a.printRating(5); a.printRating(2); HorrorMovie b = new HorrorMovie("Scare", 2.5); b.printDetails(); System.out.println(b.totalPrice(4)); b.printRating(3);'],
  ['r242', 'Food f = new Food("Tea", 5); System.out.println(f.f1(3)); System.out.println(f.f1(-1)); Burger u = new Burger("Big", 7, "Beef"); System.out.println(u.f1(2));', 'Food f = new Food("Tea", 5); System.out.println(f.totalPrice(3)); System.out.println(f.totalPrice(-1)); Burger u = new Burger("Big", 7, "Beef"); System.out.println(u.totalPrice(2));'],
  ['r241', 'c1 x = new c1(7, 2); System.out.println(x.f1()); System.out.println(new c2().factorial(5)); System.out.println(new c2().factorial(0));', 'Calculator x = new Calculator(7, 2); x.printResults(); System.out.println(new Power().raise(7, 2)); System.out.println(new Factorial().of(5)); System.out.println(new Factorial().of(0));']
];

if (!hasJava) console.log('skip javac not installed: model answers not compiled or compared');
else {
  R.forEach(function (r) {
    var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rf-'));
    fs.writeFileSync(path.join(dir, 'M.java'), noPublic(r.model));
    try { cp.execSync('javac -d "' + dir + '" "' + path.join(dir, 'M.java') + '"', { stdio: 'pipe' }); ok(true, r.id + ' model compiles'); }
    catch (e) { ok(false, r.id + ' model compiles: ' + String(e.stderr).split('\n').slice(0, 4).join(' | ')); }
  });
  SAME.forEach(function (s) {
    var r = R.filter(function (x) { return x.id === s[0]; })[0], a, b;
    try { a = build(r.code, s[1]); b = build(r.model, s[2]); ok(a === b && a.length > 0, s[0] + ' model prints exactly what the original prints (' + a.split('\n').length + ' lines)'); if (a !== b) { console.log('--- original\n' + a + '\n--- model\n' + b); } }
    catch (e) { ok(false, s[0] + ' behaviour check could not run: ' + String(e.stderr || e).split('\n').slice(0, 5).join(' | ')); }
  });
}
console.log(fail ? fail + ' failed' : 'all refactoring checks pass');
process.exit(fail ? 1 : 0);
