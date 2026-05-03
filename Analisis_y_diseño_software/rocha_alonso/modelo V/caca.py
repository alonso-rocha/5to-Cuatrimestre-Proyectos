import tkinter
class Caca:
    def __init__(self, master):
        self.master = master
        master.title("Caca")

        self.label = tkinter.Label(master, text="¡Bienvenido a la caca!")
        self.label.pack()

        self.button = tkinter.Button(master, text="Haz clic aquí", command=self.hacer_caca)
        self.button.pack()

    def hacer_caca(self):
        self.label.config(text="¡Has hecho caca!")