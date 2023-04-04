import React from 'react'
import {Button, Form} from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './login.css'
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
            <Form.Text className='title'>Login</Form.Text>
            <Form.Group className="mb-3 mt-1" controlId="formBasicEmail">
    
              <Form.Control type="email" placeholder="Enter email" className='form-inp' />
            </Form.Group>
      
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Control className='form-inp' type="password" placeholder="Password" />
            </Form.Group>
            <Button 
            type="submit" className='page-button'>
              Login
            </Button>
          </Form>
          <Form.Text className='switch-page'>Don't have an account?<a href="#">Signup</a></Form.Text>
            </div>
        </div>
    </div>
  )
}

export default Login