import Input from './components/Input';
import Button from './components/Button';

import { Container, Content, Row } from './styles';
import { useState } from 'react';
import { FaBackspace } from 'react-icons/fa';


const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleOnClear = () => {
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation('')
  };

  const handleAddNumber = (num) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${num}`)
  }

  const handleDeleteNumber = () => {
    setCurrentNumber(prev => prev.length > 1 ? prev.slice(0, -1) : "0")
  }


  const convertToNumber = (value) => {
    return Number(String(value).replace(",", "."))
  }

  const convertToString = (value) => {
    return String(value).replace(".", ",")
  }

  const handleOperation = (operator) => {
    if(firstNumber === '0'){
        setFirstNumber(currentNumber);
        setCurrentNumber('0');
        setOperation(operator);
    } else {
      const result = calculate();

      setCurrentNumber(convertToString(result));
      setFirstNumber("0");
      setOperation("");
    }
  }

  const calculate = () => {
    let first = convertToNumber(firstNumber)
    let current = convertToNumber(currentNumber)

    switch(operation){
      case '+':
        return first + current;
      case '-':
        return first - current;
      case '*':
        return first * current;
      case '/':
        return first / current;
      case '^':
        return first ** current;
      default:
        break;
    }
  }


  const handleEquals = () => {

    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0'){
      const result = calculate();

      setCurrentNumber(convertToString(result));
      setFirstNumber("0");
      setOperation("");
    }

  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber}/>
        <Row>
          <Button label="C" className="clear" onClick={handleOnClear}/>
          <Button label="^" onClick={() => handleOperation("^")}/>
          <Button label="/" onClick={() => handleOperation("/")}/>
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')}/>
          <Button label="8" onClick={() => handleAddNumber('8')}/>
          <Button label="9" onClick={() => handleAddNumber('9')}/>
          <Button label="*" onClick={() => handleOperation("*")}/>
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')}/>
          <Button label="5" onClick={() => handleAddNumber('5')}/>
          <Button label="6" onClick={() => handleAddNumber('6')}/>
          <Button label="-" onClick={() => handleOperation("-")}/>
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')}/>
          <Button label="2" onClick={() => handleAddNumber('2')}/>
          <Button label="3" onClick={() => handleAddNumber('3')}/>
          <Button label="+" onClick={() => handleOperation("+")}/>
        </Row>
        <Row>
          <Button label="0" onClick={() => handleAddNumber('0')}/>
          <Button label="," onClick={() => handleAddNumber(',')}/>
          <Button label={<FaBackspace size={20}/>} onClick={() => handleDeleteNumber()}/>
          <Button label="=" onClick={() => handleEquals()}/>
        </Row>
      </Content>
    </Container>
  );
}

export default App;
