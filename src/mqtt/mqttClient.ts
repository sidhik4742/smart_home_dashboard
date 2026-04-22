import mqtt from "mqtt";

const client = mqtt.connect("wss://mqtt.sr-tech.co.in");

export default client;
