
import { useState } from 'react';
import { initialData } from './data';
import { addOriginalValue} from './normalisedata';
import Table from "./components/Table"
import './App.css';

export default function App() {
  const [rows, setRows] = useState(addOriginalValue(initialData[0].rows));

  return (
    <div>
      <h2>Hierarchical Table</h2>
      <Table rows={rows} setRows={setRows} />
    </div>
  );
}
