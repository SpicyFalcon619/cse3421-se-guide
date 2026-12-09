/* Refactoring lab data: the real code from the past papers, what it needs, and a model refactoring.
   Your syllabus (the lecturer's list): Extract Method, Inline Method, Introduce Explaining Variable,
   Replace Method with Method Object, and Extract Class. Every model answer below uses only those.
   Two questions (out: true) need techniques that are not in the syllabus and are kept only for completeness. */
var RF_TECH = ['Extract Method', 'Inline Method', 'Introduce Explaining Variable', 'Replace Method with Method Object', 'Extract Class'];

var REFACTOR = [
  { id: 'w1', easy: true, src: 'Warm-up 1: Extract Method', code:
`public class Result {
    public void show(int m1, int m2, int m3) {
        int sum = m1 + m2 + m3;
        double average = sum / 3.0;
        System.out.println("Average: " + average);
        if (average >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}`,
  needs: [['Extract Method', 'show() does two jobs: it works out the average, and it prints the verdict. Give each job its own method with a clear name.']],
  model:
`public class Result {
    public void show(int m1, int m2, int m3) {
        double average = calculateAverage(m1, m2, m3);
        System.out.println("Average: " + average);
        printVerdict(average);
    }

    private double calculateAverage(int m1, int m2, int m3) {
        int sum = m1 + m2 + m3;
        return sum / 3.0;
    }

    private void printVerdict(double average) {
        if (average >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}`, note: 'show() now reads like a short list of steps: work out the average, print it, print the verdict. The three marks go in as parameters, and the average comes back as the return value.' },

  { id: 'w2', easy: true, src: 'Warm-up 2: Inline Method', code:
`public class Voter {
    public boolean canVote(int age) {
        return isAdult(age);
    }

    private boolean isAdult(int age) {
        return age >= 18;
    }
}`,
  needs: [['Inline Method', 'isAdult() is one line, and canVote() only passes the call along. The extra method adds a jump and no meaning: put its body straight into canVote().']],
  model:
`public class Voter {
    public boolean canVote(int age) {
        return age >= 18;
    }
}`, note: 'Same answer for every age, with one method instead of two. Inline Method is the opposite of Extract Method: use it when a method does not earn its name.' },

  { id: 'w3', easy: true, src: 'Warm-up 3: Introduce Explaining Variable', code:
`public class Cinema {
    public void enter(int age, boolean hasTicket, boolean isBanned) {
        if (age >= 18 && hasTicket && !isBanned) {
            System.out.println("Welcome");
        } else {
            System.out.println("Sorry");
        }
    }
}`,
  needs: [['Introduce Explaining Variable', 'The condition packs three rules into one line. Give the parts names: oldEnough, and allowed (ticket and not banned).']],
  model:
`public class Cinema {
    public void enter(int age, boolean hasTicket, boolean isBanned) {
        boolean oldEnough = age >= 18;
        boolean allowed = hasTicket && !isBanned;
        if (oldEnough && allowed) {
            System.out.println("Welcome");
        } else {
            System.out.println("Sorry");
        }
    }
}`, note: 'The if now reads almost like English: if old enough and allowed. The variable names explain the rules.' },

  { id: 'w4', easy: true, src: 'Warm-up 4: Replace Method with Method Object', code:
`public class Employee {
    private double basic;
    private double bonusPercent;

    public Employee(double basic, double bonusPercent) {
        this.basic = basic;
        this.bonusPercent = bonusPercent;
    }

    public double netSalary() {
        double bonus = basic * bonusPercent / 100;
        double gross = basic + bonus;
        double tax = 0;
        if (gross > 50000) {
            tax = (gross - 50000) * 0.2;
        }
        double pension = gross * 0.05;
        return gross - tax - pension;
    }
}`,
  needs: [['Replace Method with Method Object', 'netSalary() shares four variables (bonus, gross, tax, pension) between its steps, so pulling a step out with Extract Method would need many parameters. Turn the method into a class so those variables become fields, then split it up.']],
  model:
`public class Employee {
    private double basic;
    private double bonusPercent;

    public Employee(double basic, double bonusPercent) {
        this.basic = basic;
        this.bonusPercent = bonusPercent;
    }

    public double netSalary() {
        return new SalaryCalculator(basic, bonusPercent).compute();
    }
}

class SalaryCalculator {
    private double basic;
    private double bonusPercent;
    private double bonus;
    private double gross;
    private double tax;
    private double pension;

    SalaryCalculator(double basic, double bonusPercent) {
        this.basic = basic;
        this.bonusPercent = bonusPercent;
    }

    double compute() {
        bonus = basic * bonusPercent / 100;
        gross = basic + bonus;
        tax = calculateTax();
        pension = gross * 0.05;
        return gross - tax - pension;
    }

    private double calculateTax() {
        if (gross > 50000) {
            return (gross - 50000) * 0.2;
        }
        return 0;
    }
}`, note: 'The four variables are now fields, so every step can see them without any parameters. compute() lists the steps, and calculateTax() could be pulled out with Extract Method. The result is exactly the same.' },

  { id: 'w5', easy: true, src: 'Warm-up 5: Extract Class', code:
`public class Student {
    private String name;
    private String street;
    private String city;

    public Student(String name, String street, String city) {
        this.name = name;
        this.street = street;
        this.city = city;
    }

    public String fullAddress() {
        return street + ", " + city;
    }

    public void print() {
        System.out.println(name + " lives at " + fullAddress());
    }
}`,
  needs: [['Extract Class', 'Student holds two kinds of thing: who the student is, and where they live (street, city and the address text). The address parts belong together, so move them into a new Address class.']],
  model:
`public class Address {
    private String street;
    private String city;

    public Address(String street, String city) {
        this.street = street;
        this.city = city;
    }

    public String full() {
        return street + ", " + city;
    }
}

public class Student {
    private String name;
    private Address address;

    public Student(String name, String street, String city) {
        this.name = name;
        this.address = new Address(street, city);
    }

    public String fullAddress() {
        return address.full();
    }

    public void print() {
        System.out.println(name + " lives at " + fullAddress());
    }
}`, note: 'Student now only knows its name and has an Address. Everything about addresses lives in one small class, which any other class could reuse.' },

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
  needs: [['Extract Method', 'One method calculates the total, saves to a database and sends an SMS. Each job becomes its own method: calculateTotal, saveOrder, sendConfirmationSms.'], ['Introduce Explaining Variable', 'The condition X > 5000 hides its meaning: name it isLargeOrder.']],
  model:
`public class OrderProcessor {
    public void processOrder(double price, int quantity) {
        double total = calculateTotal(price, quantity);
        System.out.println("Order Total: " + total);
        if (total > 0) {
            saveOrder();
        }
        sendConfirmationSms();
    }

    private double calculateTotal(double price, int quantity) {
        double total = price * quantity;
        boolean isLargeOrder = total > 5000;
        if (isLargeOrder) {
            total = total * 0.90;
        }
        return total;
    }

    private void saveOrder() {
        System.out.println("Saving order to database...");
        // database operation
    }

    private void sendConfirmationSms() {
        System.out.println("Sending confirmation SMS...");
        // SMS operation
    }
}`, note: 'Same output in the same order. Each new method has one job, so each can be changed or tested alone. The names Y, A and X were also replaced by names that say what they do.' },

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
  needs: [['Extract Method', 'The comments “factorial” and “fibonacci sum” mark two jobs in one method. Each comment becomes a method name: factorial(n) and fibonacciSum(n).']],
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
}`, note: 'A comment that names a block of code is the clue for Extract Method: the comment becomes the method name, and the comment itself is no longer needed.' },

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
  needs: [['Extract Method', 'The constructor of A does two jobs: summing and testing for a prime. Extract sumOfPrimes() and isPrime(number). In B, extract the division into quotient().'], ['Introduce Explaining Variable', 'z == 2 means “has exactly two divisors”, which means prime: name it isPrime.']],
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
                sum = sum + candidate;
            }
        }
        return sum;
    }

    private boolean isPrime(int number) {
        int divisorCount = 0;
        for (int divisor = 1; divisor <= number; divisor++) {
            if (number % divisor == 0) {
                divisorCount++;
            }
        }
        boolean hasExactlyTwoDivisors = divisorCount == 2;
        return hasExactlyTwoDivisors;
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
}`, note: 'The prime test keeps the original idea (count the divisors) so the behaviour is certainly the same; it only has a name now.' },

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
  needs: [['Extract Method', 'In X, the three size messages become printTeamSize(). In Y, the nested loops that count become countMatches(), so m() only prints.'], ['Introduce Explaining Variable', 'i == j is “the team plays itself”: name it isSameTeam.']],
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
        System.out.println("Total number of matches: " + countMatches());
    }

    private int countMatches() {
        int pairs = 1;
        for (int first = 1; first <= teamCount; first++) {
            for (int second = 1; second <= teamCount; second++) {
                boolean isSameTeam = first == second;
                if (isSameTeam) pairs = pairs + 0;
                else pairs = pairs + 1;
            }
        }
        return pairs / 2;
    }
}`, note: 'Everything printed is identical. The official rubric for this paper also rewarded renaming every variable, making fields private and replacing the double loop with k*(k-1)/2; the first two are done here. The loop shortcut is not one of your five techniques, so the model leaves the loops as they are.' },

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
  needs: [['Extract Method', 'The three grade messages become printGrade().'], ['Introduce Explaining Variable', 'In B, the sum of the four grades gets the name sum, and the division gets the name average, instead of one variable x used twice.']],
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
        double sum = grades[0] + grades[1] + grades[2] + grades[3];
        double average = sum / 4;
        return average;
    }
}`, note: 'The original is not valid Java: an array size cannot appear in a declaration, and a double cannot be assigned to an int without a cast. The model fixes both and keeps the average as a double.' },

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
  needs: [['Extract Class', 'A, B and C repeat the same fields and the same three methods; only the genre word differs. Move them into one new class, MovieInfo, and let each genre class hold one and delegate.']],
  model:
`public class MovieInfo {
    private String title;
    private double price;

    public MovieInfo(String title, double price) {
        this.title = title;
        this.price = price;
    }

    public void printDetails(String genre) {
        System.out.print(genre + " - ");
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

public class ComedyMovie {
    private MovieInfo info;

    public ComedyMovie(String title, double price) { info = new MovieInfo(title, price); }
    public void printDetails() { info.printDetails("Comedy"); }
    public double totalPrice(int quantity) { return info.totalPrice(quantity); }
    public void printRating(int stars) { info.printRating(stars); }
}

public class HorrorMovie {
    private MovieInfo info;

    public HorrorMovie(String title, double price) { info = new MovieInfo(title, price); }
    public void printDetails() { info.printDetails("Horror"); }
    public double totalPrice(int quantity) { return info.totalPrice(quantity); }
    public void printRating(int stars) { info.printRating(stars); }
}

public class ScienceFictionMovie {
    private MovieInfo info;

    public ScienceFictionMovie(String title, double price) { info = new MovieInfo(title, price); }
    public void printDetails() { info.printDetails("Science Fiction"); }
    public double totalPrice(int quantity) { return info.totalPrice(quantity); }
    public void printRating(int stars) { info.printRating(stars); }
}`, note: 'The duplicated code now exists once. Where the three f2 methods differed (a multiplication, a for loop and a while loop that all compute the same thing), the model keeps the multiplication. In class C the original kept the total in an int, which silently cut the cents off; say so if you notice it.' },

  { id: 'r242', src: 'Summer 2024 Q5', marks: 6, code:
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
  needs: [['Extract Class', 'Food and Burger repeat the name, the price and the total-price method. Move them into a new class MenuItem; Food and Burger each hold one and delegate. Burger keeps only its own meatType.'], ['Extract Method', 'The text “Name: ..., Price: ...” is built the same way twice: make it MenuItem.describe().']],
  model:
`public class MenuItem {
    private String name;
    private int price;

    public MenuItem(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public String describe() {
        return "Name: " + name + ", Price: " + price;
    }

    public int totalPrice(int quantity) {
        if (quantity < 0) return 0;
        int total = 0;
        for (int i = 0; i < price; i++) {
            total += quantity;
        }
        return total;
    }
}

public class Food {
    private MenuItem item;

    public Food(String name, int price) {
        item = new MenuItem(name, price);
        System.out.println(item.describe());
    }

    public int totalPrice(int quantity) {
        return item.totalPrice(quantity);
    }
}

public class Burger {
    private MenuItem item;
    private String meatType;

    public Burger(String name, int price, String meatType) {
        item = new MenuItem(name, price);
        this.meatType = meatType;
        System.out.println(item.describe() + "Meat Type: " + meatType);
    }

    public int totalPrice(int quantity) {
        return item.totalPrice(quantity);
    }
}`, note: 'Identical output. The loop in totalPrice simply multiplies price by quantity; replacing it with quantity * price would also work, but that is not one of your five techniques, so the model leaves it.' },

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
  needs: [['Extract Method', 'The constructor of c1 prints five results as well as storing two numbers: move the printing into printResults().'], ['Extract Class', 'c1 also holds an unrelated job, raising a to the power b. A separate class Power makes each class do one thing.']],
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
}

public class Power {
    public int raise(int base, int exponent) {
        int result = 1;
        for (int i = 1; i <= exponent; i++) {
            result = result * base;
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
}`, note: 'The fields ans and fact were really local variables, so the model computes each value where it is needed instead of storing it in the object. Printing moves out of the constructor into printResults(); call it right after creating the object to get the same output.' },

  { id: 'r233', src: 'Fall 2023 Q5', marks: 6, out: true, code:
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
  needs: [['Extract Superclass', 'This question needs Extract Superclass and Pull Up Method, which are not in your syllabus.']],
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
}`, note: 'Every class now states only what makes it different. Skip this one: it belongs to an older version of the course.' },

  { id: 'r231', src: 'Spring 2023 Q3ii', marks: 4, out: true, code:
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
  needs: [['Extract Method', 'This question needs Remove Assignments to Parameter, Encapsulate Field and Pull Up Method, which are not in your syllabus.']],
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
}`, note: 'Skip this one: it belongs to an older version of the course.' }
];

if (typeof module !== 'undefined') module.exports = { REFACTOR: REFACTOR, RF_TECH: RF_TECH };
