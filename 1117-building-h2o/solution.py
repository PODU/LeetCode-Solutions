from threading import Semaphore, Barrier


class H2O:
    def __init__(self):
        self.h_slots = Semaphore(2)
        self.o_slots = Semaphore(1)
        self.molecule = Barrier(3)

    def hydrogen(self, releaseHydrogen: 'Callable[[], None]') -> None:
        self.h_slots.acquire()
        self.molecule.wait()
        releaseHydrogen()
        self.h_slots.release()

    def oxygen(self, releaseOxygen: 'Callable[[], None]') -> None:
        self.o_slots.acquire()
        self.molecule.wait()
        releaseOxygen()
        self.o_slots.release()
