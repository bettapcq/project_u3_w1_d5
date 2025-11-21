import 'bootstrap/dist/css/bootstrap.min.css';
import MyNav from './components/MyNav';
import HomeTitle from './components/HomeTitle';
import MoviesList from './components/MoviesList';
import Footer from './components/Footer';
import { Row } from 'react-bootstrap';

import './mycss.css';

function App() {
  return (
    <>
      <MyNav />
      <HomeTitle />
      <Row ClassName="flex-column flex-gor-1">
        <MoviesList saga="american pie" sagaTitle="The American Pie saga" />
        <MoviesList saga="matrix" sagaTitle="The Matrix saga" />
        <MoviesList saga="scary movie" sagaTitle="The Scary Movie saga" />
        <MoviesList saga="harry potter" sagaTitle="The Harry Potter saga" />
      </Row>
      <Footer />
    </>
  );
}

export default App;
