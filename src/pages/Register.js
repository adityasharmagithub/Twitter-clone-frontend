import React from 'react'
import {Button, Form} from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './register.css'
import loginImage from '../images/login.jpg'

function Login() {
  return (
    <div className='cont-body'>
        <div className="cont">
            <div className="img-cont">
                <img src={loginImage} alt="not found"/>
            </div>
            <div className="form-cont">
            
            <Form>
            <Form.Text className='title'>Register</Form.Text>
            <Form.Group className="mb-3 mt-1" controlId="formBasicText">
    
              <Form.Control type="text" placeholder="Enter fullname" className='form-inp' />
            </Form.Group>

            <Form.Group className="mb-3 mt-1" controlId="formBasicEmail">
    
              <Form.Control type="email" placeholder="Enter email" className='form-inp' />
            </Form.Group>

            <Form.Group className="mb-3 mt-1" controlId="formBasicText">
    
              <Form.Control type="text" placeholder="Enter username" className='form-inp' />
            </Form.Group>
      
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Control className='form-inp' type="password" placeholder="Password" />
            </Form.Group>
            <Button 
            type="submit" className='page-button'>
              Login
            </Button>
          </Form>
          <Form.Text className='switch-page'>Already have an account?<a href="#">Login</a></Form.Text>
            </div>
        </div>
    </div>
  )
}

export default Login