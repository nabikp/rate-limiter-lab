import "./App.css";

import Header from "./components/Header";
import Bucket from "./components/Bucket";
import Stats from "./components/Stats";
import Controls from "./components/Controls";
import RequestLog from "./components/RequestLog";

import { useBucket } from "./hooks/useBucket";

function App() {

  const {
    bucket,
    logs,
    sendRequest
  } = useBucket();

  return (
    <div className="container">

      <Header />

      <Stats bucket={bucket} />

      <Bucket bucket={bucket} />

      <Controls sendRequest={sendRequest} />

      <RequestLog logs={logs} />

    </div>
  );
}

export default App;