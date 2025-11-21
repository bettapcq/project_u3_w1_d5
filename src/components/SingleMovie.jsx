import { Component } from 'react';
import { Image } from 'react-bootstrap';

class SingleMovie extends Component {
  render() {
    return (
      <Image
        src={this.props.posterSrc}
        alt="movie cover"
        className="img-fluid object-fit-cover h-100 py-3"
      />
    );
  }
}

export default SingleMovie;
