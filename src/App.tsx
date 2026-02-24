import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "./firebase";

function App() {
  const [temperature, setTemperature] = useState<number>(0);
  const [humidity, setHumidity] = useState<number>(0);
  const [status, setStatus] = useState<string>("NORMAL");

  useEffect(() => {
    const dataRef = ref(database, "devices/env_node_1");

    const unsubscribe = onValue(dataRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        setTemperature(data.temperature || 0);
        setHumidity(data.humidity || 0);

        if (data.control?.led === true) {
          setStatus("HIGH TEMP ⚠");
        } else {
          setStatus("NORMAL ✅");
        }
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌍 IoT Monitoring Dashboard</h1>

      <h2>Temperature: {temperature} °C</h2>
      <h2>Humidity: {humidity} %</h2>

      <h2>Status: {status}</h2>
    </div>
  );
}

export default App;