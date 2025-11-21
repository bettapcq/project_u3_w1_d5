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
      <Row className="flex-column flex-gor-1">
        <MoviesList saga="american pie" sagaTitle="The American Pie saga" />
        <MoviesList saga="matrix" sagaTitle="The Matrix saga" />
        <MoviesList saga="hunger games" sagaTitle="The Hunger Games saga" />
        <MoviesList saga="scary movie" sagaTitle="The Scary Movie saga" />
      </Row>
      <Row>
        
      </Row>
      <Footer />
    </>
  );
}

export default App;
