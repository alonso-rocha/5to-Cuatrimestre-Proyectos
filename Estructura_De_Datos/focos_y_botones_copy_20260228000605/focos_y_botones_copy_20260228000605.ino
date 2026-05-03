// ----------- Definición de Nodo -------------
struct Nodo {
  int pinLED;
  Nodo* siguiente;
};

// ----------- Variables Globales -------------
Nodo* cima = NULL;   // Tope de la pila
int contador = 0;
const int MAX_LEDS = 5;

int leds[MAX_LEDS] = {13, 12, 27, 26, 25};

const int botonPush = 18;
const int botonPop = 19;

// ----------- Función PUSH -------------
void push(int pin) {
  if (contador >= MAX_LEDS) {
    Serial.println("Pila llena");
    return;
  }

  Nodo* nuevo = new Nodo();
  nuevo->pinLED = pin;
  nuevo->siguiente = cima;
  cima = nuevo;

  digitalWrite(pin, HIGH);
  contador++;
}

// ----------- Función POP -------------
void pop() {
  if (cima == NULL) {
    Serial.println("Pila vacia");
    return;
  }

  digitalWrite(cima->pinLED, LOW);

  Nodo* temp = cima;
  cima = cima->siguiente;
  delete temp;

  contador--;
}

// ----------- Setup -------------
void setup() {
  Serial.begin(115200);

  for (int i = 0; i < MAX_LEDS; i++) {
    pinMode(leds[i], OUTPUT);
    digitalWrite(leds[i], LOW);
  }

  pinMode(botonPush, INPUT_PULLUP);
  pinMode(botonPop, INPUT_PULLUP);
}

// ----------- Loop -------------
void loop() {

  if (digitalRead(botonPush) == LOW) {
    if (contador < MAX_LEDS) {
      push(leds[contador]);
    } else {
      Serial.println("No se puede hacer push, pila llena");
    }
    delay(300);
  }

  if (digitalRead(botonPop) == LOW) {
    pop();
    delay(300);
  }
}