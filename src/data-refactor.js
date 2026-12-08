/* Refactoring lab data: the real code from the past papers, what it needs, and a model refactoring.
   The papers' official rubric (Summer 2025): rename all variables (2), encapsulate fields with access modifiers (1), substitute an algorithm (1). */
var RF_TECH = ['Rename', 'Encapsulate Field', 'Extract Method', 'Substitute Algorithm', 'Extract Superclass', 'Pull Up Method', 'Split Temporary Variable', 'Remove Assignments to Parameter', 'Replace Magic Number with Constant', 'Replace Temp with Query', 'Introduce Explaining Variable', 'Extract Class', 'Move Method', 'Hide Delegate', 'Remove Middle Man', 'Inline Method'];

var REFACTOR = [
  { id: 'r262', src: 'Summer 2026 Q5b', marks: 4, code:
`public class Y {
    public void A(double price, int quantity) {
        double X = price * quantity;
        if (X > 5000) {
            X = X * 0.90;
        }
        System.out.println("Order Total: " + X);
        if (X > 0) {
            System.out.println("Saving order to database...");
            // database operation
        }
        System.out.println("Sending confirmation SMS...");
        // SMS operation
    }
}`,
  needs: [['Rename', 'Y, A and X say nothing: OrderProcessor, processOrder, total.'], ['Extract Method', 'One method calculates the total, saves to a database and sends an SMS: split into calculateTotal, saveOrder, sendConfirmationSms.'], ['Replace Magic Number with Constant', '5000 and 0.90 are unexplained: DISCOUNT_THRESHOLD and DISCOUNT_FACTOR.']],
  model:
`public class OrderProcessor {
    private static final double DISCOUNT_THRESHOLD = 5000;
    private static final double DISCOUNT_FACTOR = 0.90;

    public void processOrder(double price, int quantity) {
        double total = calculateTotal(price, quantity);
        System.out.println("Order Total: " + total);
        if (total > 0) {
            saveOrder(total);
        }
        sendConfirmationSms();
    }

    private double calculateTotal(double price, int quantity) {
        double total = price * quantity;
        if (total > DISCOUNT_THRESHOLD) {
            total = total * DISCOUNT_FACTOR;
        }
        return total;
    }

    private void saveOrder(double total) {
        System.out.println("Saving order to database...");
        // database operation
    }

    private void sendConfirmationSms() {
        System.out.println("Sending confirmation SMS...");
        // SMS operation
    }
}`, note: 'Behaviour is the same: same output in the same order. Each new method has one job, so each can be changed or tested alone.' },

  { id: 'r261', src: 'Spring 2026 Q5b', marks: 4, code:
`public class A {
    public void X(int n) {
        // factorial
        int f = 1;
        for (int i = 1; i <= n; i++) {
            f = f * i;
        }
        System.out.println("Factorial: " + f);
        // fibonacci sum
        int a = 0, b = 1, s = 0;
        for (int i = 0; i < n; i++) {
            s = s + a;
            int t = a + b;
            a = b;
            b = t;
        }
        System.out.println("Fibonacci sum: " + s);
    }
}`,
  needs: [['Rename', 'A, X, f, a, b, s, t: MathReport, printReport, result, current, next, sum.'], ['Extract Method', 'The comments “factorial” and “fibonacci sum” mark two jobs in one method: factorial(n) and fibonacciSum(n).']],
  model:
`public class MathReport {
    public void printReport(int n) {
        System.out.println("Factorial: " + factorial(n));
        System.out.println("Fibonacci sum: " + fibonacciSum(n));
    }

    private int factorial(int n) {
        int result = 1;
        for (int i = 1; i <= n; i++) {
            result = result * i;
        }
        return result;
    }

    private int fibonacciSum(int n) {
        int current = 0, next = 1, sum = 0;
        for (int i = 0; i < n; i++) {
            sum = sum + current;
            int following = current + next;
            current = next;
            next = following;
        }
        return sum;
    }
}`, note: 'A comment that names a block of code is the clue for Extract Method: the comment becomes the method name.' },

  { id: 'r253', src: 'Fall 2025 Q5b', marks: 4, code:
`public class A {
    int x;
    A(int x){
        this.x = x;
        int y = 0;
        for (int i = 2; i <= x; i++) {
            int z = 0;
            for (int j = 1; j <= i; j++) {
                if (i % j == 0) z++;
            }
            if (z == 2) y = y + i;
        }
        System.out.println("Sum of primes: " + y);
    }
}
public class B {
    int a;
    int b;
    B(int a, int b) {
        this.a = a;
        this.b = b;
        int c = a / b;
        System.out.println("Result of division: " + c);
    }
}`,
  needs: [['Rename', 'A, B, x, y, z, a, b, c: PrimeSumCalculator, limit, sum, Division, dividend, divisor, quotient.'], ['Encapsulate Field', 'Package-private fields x, a, b: make them private.'], ['Extract Method', 'The constructor does the work of two jobs: sumOfPrimes() and isPrime(number).'], ['Substitute Algorithm', 'Counting every divisor to find a prime is slow; test divisors only up to the square root and stop at the first one.']],
  model:
`public class PrimeSumCalculator {
    private int limit;

    public PrimeSumCalculator(int limit) {
        this.limit = limit;
        System.out.println("Sum of primes: " + sumOfPrimes());
    }

    private int sumOfPrimes() {
        int sum = 0;
        for (int candidate = 2; candidate <= limit; candidate++) {
            if (isPrime(candidate)) {
                sum += candidate;
            }
        }
        return sum;
    }

    private boolean isPrime(int number) {
        for (int divisor = 2; divisor * divisor <= number; divisor++) {
            if (number % divisor == 0) {
                return false;
            }
        }
        return true;
    }
}

public class Division {
    private int dividend;
    private int divisor;

    public Division(int dividend, int divisor) {
        this.dividend = dividend;
        this.divisor = divisor;
        System.out.println("Result of division: " + quotient());
    }

    private int quotient() {
        return dividend / divisor;
    }
}`, note: 'Same answers as before for every input. The prime test now stops early, which is the algorithm substitution the rubric rewards.' },

  { id: 'r252', src: 'Summer 2025 Q5b', marks: 4, code:
`public class X {
    String x;
    int y;
    X(String x, int y) {
        this.x = x;
        this.y = y;
        System.out.println("Sport: " + x + " is played among " + y + " players");
        if (y > 10) System.out.println("Big team game");
        if (y > 5) System.out.println("Medium team game");
        if (y > 0) System.out.println("Small team game");
    }
}
public class Y {
    String z;
    int k;
    Y(String z, int k) {
        this.z = z;
        this.k = k;
        System.out.println("Tournament: " + z + " is created with " + k + " teams.");
    }
    void m() {
        int n = 1;
        for (int i = 1; i <= k; i++) {
            for (int j = 1; j <= k; j++) {
                if (i == j) n = n + 0;
                else n = n + 1;
            }
        }
        n = n/2;
        System.out.println("Total number of matches: " + n);
    }
}`,
  needs: [['Rename', 'X, Y, x, y, z, k, n, m: Sport, name, playerCount, Tournament, teamCount, matches, printMatchCount (2 marks in the rubric).'], ['Encapsulate Field', 'All four fields are package-private: make them private (1 mark).'], ['Substitute Algorithm', 'The double loop counts every pair twice; the number of matches is simply k(k-1)/2 (1 mark).'], ['Extract Method', 'The size messages can move into printTeamSize().']],
  model:
`public class Sport {
    private String name;
    private int playerCount;

    public Sport(String name, int playerCount) {
        this.name = name;
        this.playerCount = playerCount;
        System.out.println("Sport: " + name + " is played among " + playerCount + " players");
        printTeamSize();
    }

    private void printTeamSize() {
        if (playerCount > 10) System.out.println("Big team game");
        if (playerCount > 5) System.out.println("Medium team game");
        if (playerCount > 0) System.out.println("Small team game");
    }
}

public class Tournament {
    private String name;
    private int teamCount;

    public Tournament(String name, int teamCount) {
        this.name = name;
        this.teamCount = teamCount;
        System.out.println("Tournament: " + name + " is created with " + teamCount + " teams.");
    }

    public void printMatchCount() {
        int matches = teamCount * (teamCount - 1) / 2;
        System.out.println("Total number of matches: " + matches);
    }
}`, note: 'Check the algorithm: the loops give n = 1 + k(k-1), and (1 + k(k-1)) / 2 in integer division equals k(k-1)/2 because k(k-1) is always even. The three if statements are kept as they were, so the output is identical.' },

  { id: 'r251', src: 'Spring 2025 Q5b', marks: 4, code:
`public class A {
    String a;
    double b;
    A(String a, double b) {
        this.a = a;
        this.b = b;
        System.out.println("Name: " + a + ", CGPA: " + b);
        if(b>3.5) System.out.println("Best");
        if(b>3.0) System.out.println("Better");
        if(b>2.0) System.out.println("Good");}
}
public class B {
    double b[4];
    double p1(){
        int x = b[0]+b[1]+b[2]+b[3];
        x = x/4;
        return x;}
}`,
  needs: [['Rename', 'A, B, a, b, p1, x: Student, name, cgpa, GradeAverage, grades, average, sum.'], ['Encapsulate Field', 'Package-private fields a, b: make private.'], ['Extract Method', 'The grade messages move into printGrade().'], ['Split Temporary Variable', 'x is first a sum and then an average: use sum and average.'], ['Substitute Algorithm', 'Adding four array items by hand becomes a loop over the array.']],
  model:
`public class Student {
    private String name;
    private double cgpa;

    public Student(String name, double cgpa) {
        this.name = name;
        this.cgpa = cgpa;
        System.out.println("Name: " + name + ", CGPA: " + cgpa);
        printGrade();
    }

    private void printGrade() {
        if (cgpa > 3.5) System.out.println("Best");
        if (cgpa > 3.0) System.out.println("Better");
        if (cgpa > 2.0) System.out.println("Good");
    }
}

public class GradeAverage {
    private double[] grades = new double[4];

    public double average() {
        double sum = 0;
        for (double grade : grades) {
            sum += grade;
        }
        return sum / grades.length;
    }
}`, note: 'The original is not valid Java: an array size cannot appear in a declaration, and a double cannot be assigned to an int without a cast. The model fixes both, and also keeps the average as a double instead of cutting it to an int.' },

  { id: 'r243', src: 'Fall 2024 Q5b', marks: 4, code:
`public class A {
    String a; double b;
    A(String a, double b) { this.a = a; this.b = b; }
    void f1() {
        System.out.print("Comedy - ");
        System.out.println("Name: " + a + ", Price: " + b);
    }
    double f2(int a) { return a*b; }
    void f3(int star) {
        if(star>4) System.out.println("Great");
        else System.out.println("Moderate");
    }
}
public class B {
    String a; double b;
    B(String a, double b) { this.a = a; this.b = b; }
    void f1() {
        System.out.print("Horror - ");
        System.out.println("Name: " + a + ", Price: " + b);
    }
    double f2(int a) {
        double x = 0;
        for(int i=1; i<=a; i++) x += b;
        return x;
    }
    void f3(int star) {
        if(star>4) System.out.println("Great");
        else System.out.println("Moderate");
    }
}
public class C {
    String a; double b;
    C(String a, double b) { this.a = a; this.b = b; }
    void f1(){
        System.out.print("Science Fiction - ");
        System.out.println("Name: " + a + ", Price: " + b);
    }
    double f2(int a) {
        int i = 1;
        int x = 0;
        while(i <= a) { x += b; i++; }
        return x;
    }
    void f3(int star) {
        if(star>4) System.out.println("Great");
        else System.out.println("Moderate");
    }
}`,
  needs: [['Extract Superclass', 'A, B and C share fields a and b and the same three methods: create Movie.'], ['Pull Up Method', 'f3 is identical in all three, and f2 does the same thing: move them up into Movie.'], ['Substitute Algorithm', 'The for and while loops add b, a times: return quantity * price.'], ['Rename', 'a, b, f1, f2, f3, star: title, price, printDetails, totalPrice, printRating, stars.'], ['Encapsulate Field', 'Make title and price private.']],
  model:
`public abstract class Movie {
    private String title;
    private double price;

    protected Movie(String title, double price) {
        this.title = title;
        this.price = price;
    }

    protected abstract String genre();

    public void printDetails() {
        System.out.print(genre() + " - ");
        System.out.println("Name: " + title + ", Price: " + price);
    }

    public double totalPrice(int quantity) {
        return quantity * price;
    }

    public void printRating(int stars) {
        if (stars > 4) System.out.println("Great");
        else System.out.println("Moderate");
    }
}

public class ComedyMovie extends Movie {
    public ComedyMovie(String title, double price) { super(title, price); }
    protected String genre() { return "Comedy"; }
}

public class HorrorMovie extends Movie {
    public HorrorMovie(String title, double price) { super(title, price); }
    protected String genre() { return "Horror"; }
}

public class ScienceFictionMovie extends Movie {
    public ScienceFictionMovie(String title, double price) { super(title, price); }
    protected String genre() { return "Science Fiction"; }
}`, note: 'Only the genre differs, so only the genre stays in the subclasses. In class C the original kept the running total in an int, which silently cut the cents off; the single pulled-up method fixes that, so say so if asked.' },

  { id: 'r242', src: 'Summer 2024 Q5a', marks: 6, code:
`class Food {
    String a;
    int b;
    Food(String a, int b)
    {
        this.a = a;
        this.b = b;
        System.out.println("Name: " + a + ", Price: " + b);
    }
    int f1(int a)
    {
        if(a < 0) return 0;
        else {
            int temp = 0;
            for (int i = 0; i < b; i++) {
                temp += a;
            }
            return temp;
        }
    }
}
class Burger {
    String a;
    int b;
    String c;
    Burger(String a, int b, String c)
    {
        this.a = a;
        this.b = b;
        this.c = c;
        System.out.println("Name: " + a + ", Price: " + b + "Meat Type: " + c);
    }
    int f1(int a)
    {
        if(a < 0) return 0;
        else {
            int temp = 0;
            for (int i = 0; i < b; i++) {
                temp += a;
            }
            return temp;
        }
    }
}`,
  needs: [['Extract Superclass', 'Burger repeats everything in Food and adds one field: Burger extends Food.'], ['Pull Up Method', 'f1 is identical, so it lives once in Food.'], ['Substitute Algorithm', 'The loop adds a, b times: quantity * price.'], ['Rename', 'a, b, c, f1, temp: name, price, meatType, totalPrice.'], ['Encapsulate Field', 'Make the fields private.']],
  model:
`public class Food {
    private String name;
    private int price;

    public Food(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public void printDetails() {
        System.out.println("Name: " + name + ", Price: " + price);
    }

    public int totalPrice(int quantity) {
        if (quantity < 0) return 0;
        return quantity * price;
    }
}

public class Burger extends Food {
    private String meatType;

    public Burger(String name, int price, String meatType) {
        super(name, price);
        this.meatType = meatType;
    }

    @Override
    public void printDetails() {
        super.printDetails();
        System.out.println("Meat Type: " + meatType);
    }
}`, note: 'One honest change: constructors that print make a subclass print twice, so the printing moves into printDetails(), which the caller invokes after creating the object. Say that in the exam if you make the same choice.' },

  { id: 'r241', src: 'Spring 2024 Q5b', marks: 4, code:
`class c1{
    public int a,b,ans;
    public c1(int a, int b)
    {
        this.a = a;
        this.b = b;
        System.out.println("First num = " + a);
        System.out.println("Second num = " + b);
        ans = a + b;
        System.out.println("Sum = " + ans);
        ans = a - b;
        System.out.println("Difference = " + ans);
        ans = a * b;
        System.out.println("Product = " + ans);
        ans = a / b;
        System.out.println("Quotient = " + ans);
    }
    public int f1()
    {
        ans = 1;
        for(int i=1; i<=b; i++)
            ans *= a;
        return ans;
    }
}
class c2
{
    int fact;
    public int factorial(int n)
    {
        fact = 1;
        for(int i=1; i<=n; i++)
            fact = fact * i;
        return fact;
    }
}`,
  needs: [['Rename', 'c1, c2, a, b, ans, f1, fact: Calculator, first, second, power, Factorial.'], ['Encapsulate Field', 'a, b and ans are public: make them private (and ans disappears).'], ['Replace Temp with Query', 'ans is reused for five different results: drop the field and compute each value where it is printed.'], ['Extract Method', 'The constructor prints five results: move them into printResults().']],
  model:
`public class Calculator {
    private int first;
    private int second;

    public Calculator(int first, int second) {
        this.first = first;
        this.second = second;
    }

    public void printResults() {
        System.out.println("First num = " + first);
        System.out.println("Second num = " + second);
        System.out.println("Sum = " + (first + second));
        System.out.println("Difference = " + (first - second));
        System.out.println("Product = " + (first * second));
        System.out.println("Quotient = " + (first / second));
    }

    public int power() {
        int result = 1;
        for (int i = 1; i <= second; i++) {
            result *= first;
        }
        return result;
    }
}

public class Factorial {
    public int of(int n) {
        int result = 1;
        for (int i = 1; i <= n; i++) {
            result = result * i;
        }
        return result;
    }
}`, note: 'The fields ans and fact were really local variables: results should not be stored in the object. As before, printing moves out of the constructor into printResults().' },

  { id: 'r233', src: 'Fall 2023 Q5', marks: 6, code:
`public class FairPhone {
    private double displaySize;
    private Battery battery;
    private String networkProvider;
    public void swapBattery() { System.out.println("Swap done"); }
}
public class IPad {
    private double displaySize;
    private Battery battery;
    public void swapBattery() { System.out.println("Error! Swap not possible"); }
}
public class IPhone {
    private double displaySize;
    private Battery battery;
    private String networkProvider;
    public void swapBattery() { System.out.println("Error! Swap not possible"); }
}
public class Battery { private int capacity; }
public class ICEVehicle {
    private double engineCapcity;
    public void swapBattery() { System.out.println("Error! Swap not possible"); }
}
public class ElectricVehicle {
    private Battery battery;
    private double engine capcity;
    public void swapBattery() { System.out.println("Swap done"); }
}`,
  needs: [['Extract Superclass', 'Three devices share displaySize, battery and swapBattery: Gadget. Two vehicles share the engine field: Vehicle.'], ['Pull Up Method', 'The “Error! Swap not possible” body is repeated four times: it becomes the default in the superclass, and only the swappable ones override it.'], ['Extract Class', 'networkProvider belongs to phones only: a Phone class between Gadget and the two phones.'], ['Rename', 'The misspelt engineCapcity and the invalid “engine capcity” become engineCapacity.']],
  model:
`public class Battery {
    private int capacity;
}

public abstract class Gadget {
    private double displaySize;
    private Battery battery;

    public void swapBattery() {
        System.out.println("Error! Swap not possible");
    }
}

public class Phone extends Gadget {
    private String networkProvider;
}

public class FairPhone extends Phone {
    @Override
    public void swapBattery() {
        System.out.println("Swap done");
    }
}

public class IPhone extends Phone { }

public class IPad extends Gadget { }

public class Vehicle {
    private double engineCapacity;

    public void swapBattery() {
        System.out.println("Error! Swap not possible");
    }
}

public class ICEVehicle extends Vehicle { }

public class ElectricVehicle extends Vehicle {
    private Battery battery;

    @Override
    public void swapBattery() {
        System.out.println("Swap done");
    }
}`, note: 'Every class now states only what makes it different. IPad, IPhone and ICEVehicle are empty because they use the default.' },

  { id: 'r231', src: 'Spring 2023 Q3ii', marks: 4, code:
`class XYZ{
    public int v;
    private int x;

    public int cl(int k,int m){
        k=k*2;
        m=m+6;
        return 2*(k+m);
    }
    public int cl2(){
        return x*x;
    }
}

class Z extends XYZ{
    public int x;
    public int sum(int a, int b){
        return a+b;
    }
    public int sqr(){
        return x*x;
    }
}`,
  needs: [['Remove Assignments to Parameter', 'cl changes its parameters k and m: use local variables.'], ['Encapsulate Field', 'v and x are public: make them private with getters and setters.'], ['Pull Up Method', 'sqr in Z repeats cl2 in XYZ, and Z hides the parent field x with its own: keep one.'], ['Rename', 'XYZ, Z, cl, cl2, sqr, k, m, v, x: Calculator, compute, square, first, second.']],
  model:
`class Calculator {
    private int base;

    public int getBase() { return base; }
    public void setBase(int base) { this.base = base; }

    public int compute(int first, int second) {
        int doubled = first * 2;
        int shifted = second + 6;
        return 2 * (doubled + shifted);
    }

    public int square() {
        return base * base;
    }
}

class ExtendedCalculator extends Calculator {
    public int sum(int a, int b) {
        return a + b;
    }
}`, note: 'The subclass had its own public x that hid the parent’s x, so sqr and cl2 read different fields: a bug waiting to happen. One field and one square() fixes it. The field v was never used, so it is removed; say that you checked.' }
];

if (typeof module !== 'undefined') module.exports = { REFACTOR: REFACTOR, RF_TECH: RF_TECH };
