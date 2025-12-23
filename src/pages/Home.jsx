import Container from '../components/Container';

function Home() {
  return (
    <Container>
      <div className="page-content">
        <h1>Welcome to React Practice</h1>
        <p>This is a practice project following the "Thinking in React" tutorial.</p>
        <p>Navigate to the Products page to see the filterable product table in action.</p>
      </div>
    </Container>
  );
}

export default Home;

