import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import { Navbar, Container, NavDropdown, Form, Dropdown, Modal, Button } from 'react-bootstrap';
import { HiLogin, HiOutlineShoppingBag, HiUserCircle  } from 'react-icons/hi';
import { useMediaQuery } from 'react-responsive';
import { changeFloatCartState } from '../services/carts/actions';
import { FaFacebookF } from 'react-icons/fa';
import { formatPrice } from '../services/util';

function LoginModal({ state, handleState }) {
  const handleClose = () => handleState(false);

  return (
    <>
      <Modal show={state} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='d-flex justify-content-center align-items-center'>
            <button type='button' className='btn btn-primary'><FaFacebookF/> Login With Facebook</button>
          </div>
          <div className='position-relative'>
            <hr />
            <div className='position-absolute top-50 start-50 translate-middle'>OR</div>
          </div>
          <div style={{width: "80%", margin: "0 auto", marginBottom: "20px"}}>
            <form>
              <div className='mb-3'>
                <input type='text' className='form-control' placeholder='Enter Email' />
              </div>
              <div className='mb-3'>
                <input type='password' className='form-control' placeholder='Enter Password' />
              </div>
              <div>
                <button type='button' onClick={handleClose} className='btn btn-primary d-flex align-items-center'>Login<HiLogin className='ms-1' style={{fontSize: "20px"}} /></button>
              </div>
            </form>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

const Appbar = ({cartTotal, bags, changeFloatCartState}) => {
  const isSmallScreen = useMediaQuery({
    query : '(max-width: 991px)'
  });
  const isBigScreen = useMediaQuery({
    query : '(min-width: 992px)'
  });

  const [show, setShow] = useState(false);

  let total = 0, totalAmount = 0;

  bags.forEach(bag => {
    bag.items.forEach(item => {
      total += item.quantity;
      totalAmount += item.quantity * item.price;
    });
  });

  totalAmount = `${cartTotal.currencyFormat}${(totalAmount).toFixed(2).replace('.', '.')}`;
  
  return (
    <>
    <LoginModal state={show} handleState={setShow} />
    {isSmallScreen && 
     <Navbar bg="danger" variant='dark' sticky='top' collapseOnSelect expand="lg" >
     <Container>
       <Navbar.Brand href="#home" style={{fontSize: '30px', color: 'white'}}>LOGO</Navbar.Brand>
        <button type="button" className="btn btn-danger cart-icon" onClick={() => changeFloatCartState()}>
          <HiOutlineShoppingBag style={{fontSize: '30px', color: '#eee'}} />
          <br />
          <span style={{whiteSpace: "nowrap", marginTop: "5px", fontSize: "14px"}}>{totalAmount}</span>
        </button>
        <button type="button" className="btn btn-danger cart-icon" onClick={() => setShow(true)}>
          <HiUserCircle style={{fontSize: '30px', color: '#eee'}} />
        </button>
       <Navbar.Toggle aria-controls="responsive-navbar-nav" />
       <Navbar.Collapse id="responsive-navbar-nav" className='justify-content-end'>
         <NavDropdown title="Cloths" id="collasible-nav-dropdown">
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 1</NavDropdown.Item>
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 2</NavDropdown.Item>
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 3</NavDropdown.Item>
         </NavDropdown>
         <NavDropdown title="Watches" id="collasible-nav-dropdown">
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 1</NavDropdown.Item>
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 2</NavDropdown.Item>
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 3</NavDropdown.Item>
         </NavDropdown>
         <NavDropdown title="Home Decor" id="collasible-nav-dropdown">
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 1</NavDropdown.Item>
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 2</NavDropdown.Item>
           <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 3</NavDropdown.Item>
         </NavDropdown>
         <Form className="my-2">
           <Form.Control type="text" placeholder="Search..." />
         </Form>
       </Navbar.Collapse> 
     </Container>
   </Navbar> 
    }
    {isBigScreen && 
      <Navbar bg="danger" variant='dark' sticky='top' collapseOnSelect expand="lg">
        <Container>
          <Navbar.Brand href="#home" style={{fontSize: '30px', color: 'white'}}>LOGO</Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav" className='justify-content-end'>
            <NavDropdown title="Cloths" id="collasible-nav-dropdown">
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 1</NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 2</NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 3</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Watches" id="collasible-nav-dropdown">
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 1</NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 2</NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 3</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Home Decor" id="collasible-nav-dropdown">
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 1</NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 2</NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => {window.alert('Category Link Clicked!')}}>Sub Menu 3</NavDropdown.Item>
            </NavDropdown>
            <Form className="my-2">
              <Form.Control type="text" placeholder="Search..." />
            </Form>
          </Navbar.Collapse> 
        </Container>
        <button type="button" className="btn btn-danger cart-icon" onClick={() => changeFloatCartState()}>
          <HiOutlineShoppingBag style={{fontSize: '30px', color: '#eee'}} /><br />
          <span style={{whiteSpace: "nowrap", marginTop: "5px", fontSize: "14px"}}>{totalAmount}</span>
        </button>
        <button type="button" className="btn btn-danger cart-icon" onClick={() => setShow(true)}>
          <HiUserCircle style={{fontSize: '30px', color: '#eee'}} />
        </button>
        
      </Navbar>
    }
    
    </>
  );
};

Appbar.propTypes = {
  changeFloatCartState: PropTypes.func.isRequired
};

const mapsToProps = state => ({
  cartTotal: state.total.data,
  bags: state.carts.bags
});

export default connect(
  mapsToProps,
  { changeFloatCartState }
)(Appbar);