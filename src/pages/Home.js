import Container from 'react-bootstrap/Container'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Image from 'react-bootstrap/Image'
import Selfie from '../images/Selfie.png'
import Icon from '../images/TilingPattern.png'

function Home() {
  return (
    <>
      <h1 className="p-3"> <span>
        About Me
      </span> </h1>
      <div className="mt-5 bg-primary bg-opacity-10">
        <Container>
          <Row className="text-center align-items-center">
          <Col xs={12} md={6} className="lh-lg">
            <img alt="Fun Icon" width="80px" src={Icon} />
            <br/>
            <br/>
            <h2> Spenser Dewey </h2>
            <em>(they/them)</em>
            <br/>
            <br/>
            <h4> Software Engineer </h4>
            <br/>
            <img alt="Fun Icon" width="80px" src={Icon} />
          </Col>
          <Col className="text-center ml-5 d-md-flex justify-content-end" xs={12} md={6}>
            <Image className="selfie" alt="Spenser Dewey" width="50%" src={Selfie} rounded />
          </Col>
          </Row>
        </Container>
      </div>
      <p className="text-center mt-1 fs-5">
        // TIMELINE??
        Hello! I'm a recent graduate from Northeastern University, where I studied Computer Engineering and Computer Science, and minored in Robotics.
      </p>

      <p className="text-center fs-5">
        I'm primarily interested in firmware, embedded programming, and robotics, but I've experimented with many types of technology;
        From database design and web development to FPGA programming. See the projects page for more information.
      </p>

      <p className="text-center fs-5">
        I'm currently employed at ProtoinnovationsLLC, a Space Robotics company. (INSERT SOMETHING HERE, LIKE A ROCKET GRAPHIC)
      </p>

      <p className="text-center fs-5">
        Non-professionally, I enjoy playing board games, hiking, and reading sci-fi or fantasy novels.
      </p>
    </>
  );
}

export default Home;
