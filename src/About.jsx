import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function About() {

  const[n1, setN1]=useState(0);
  const[n2, setN2]=useState(0);
  const[ans, setAns]=useState(0);

  let setn1=(e)=>{setN1(e.target.value)}
  let setn2=(e)=>{setN2(e.target.value)}

  let add=()=>{
    let ans = Number (n1) + Number (n2)
    setAns(ans)

  }


  return (
    <>
     <h1>This Is About Page</h1>
      <Form.Control type="number" onChange={setn1} placeholder="Enter 1st no.: " />
      <br />
       <Form.Control type="number" onChange={setn2} placeholder="Enter 2nd no.: " />
      <br />
     <Button variant="warning" onClick={add} >Success</Button>
     <h1>{ans}</h1>
      
    </>
  )
}
