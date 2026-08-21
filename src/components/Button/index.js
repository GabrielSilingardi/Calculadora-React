
import { ButtonContainer } from './styles';

const Button = ({label, onClick, className}) => {
    return (
      <ButtonContainer className={className} onClick={onClick} type="button">
       {label}
      </ButtonContainer>
    );
  }
  
  export default Button;