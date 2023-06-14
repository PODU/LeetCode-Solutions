from threading import Event


class Foo:
    def __init__(self):
        self.done1 = Event()
        self.done2 = Event()

    def first(self, printFirst: 'Callable[[], None]') -> None:
        printFirst()
        self.done1.set()

    def second(self, printSecond: 'Callable[[], None]') -> None:
        self.done1.wait()
        printSecond()
        self.done2.set()

    def third(self, printThird: 'Callable[[], None]') -> None:
        self.done2.wait()
        printThird()
