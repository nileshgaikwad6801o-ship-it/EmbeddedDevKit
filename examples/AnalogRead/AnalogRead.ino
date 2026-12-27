// Classic ESP32: GPIO34 input only. Use a safe 0–3.3 V signal; ADC range depends on attenuation.
void setup(){Serial.begin(115200);}
void loop(){Serial.println(analogRead(34));delay(100);}
