from threading import Semaphore


class FizzBuzz:
    def __init__(self, n: int):
        self.n = n
        self.driver = Semaphore(1)
        self.fizz_turn = Semaphore(0)
        self.buzz_turn = Semaphore(0)
        self.fizzbuzz_turn = Semaphore(0)

    def fizz(self, printFizz: 'Callable[[], None]') -> None:
        for i in range(3, self.n + 1, 3):
            if i % 5 != 0:
                self.fizz_turn.acquire()
                printFizz()
                self.driver.release()

    def buzz(self, printBuzz: 'Callable[[], None]') -> None:
        for i in range(5, self.n + 1, 5):
            if i % 3 != 0:
                self.buzz_turn.acquire()
                printBuzz()
                self.driver.release()

    def fizzbuzz(self, printFizzBuzz: 'Callable[[], None]') -> None:
        for _ in range(15, self.n + 1, 15):
            self.fizzbuzz_turn.acquire()
            printFizzBuzz()
            self.driver.release()

    def number(self, printNumber: 'Callable[[int], None]') -> None:
        for i in range(1, self.n + 1):
            self.driver.acquire()
            if i % 15 == 0:
                self.fizzbuzz_turn.release()
            elif i % 3 == 0:
                self.fizz_turn.release()
            elif i % 5 == 0:
                self.buzz_turn.release()
            else:
                printNumber(i)
                self.driver.release()
