import Badge from './components/Badge';

function App() {
  return (
    <div style={{ padding: '30px'}}>
      <h1>My Reusable Badges</h1>
      <Badge label="Course" value="React" />
      <Badge label="Week" value="1" />
      <Badge label="Topic" value="Props" />
      <Badge label="Level" value="Beginner" /> 
      <Badge label="Status" value="Incomplete" />
      <h4>Amena Miri</h4>
    </div>
  );
}

export default App;