import React from 'react';
import styled from 'styled-components';

const InputContainer = styled.div`
  display: flex;
  align-items: center;
`;

const Prompt = styled.span`
  color: ${({ theme }) => theme.colors.green};
  margin-right: 10px;
`;

const StyledInput = styled.input`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.foreground};
  font-family: ${({ theme }) => theme.fonts.main};
  font-size: 1em;
  flex-grow: 1;
  outline: none;
`;

// Wrap the component in React.forwardRef
const Input = React.forwardRef(({ value, onChange, onKeyDown }, ref) => (
    <InputContainer>
        <Prompt>guest@portfolio:~$</Prompt>
        <StyledInput
            // Use the forwarded ref here
            ref={ref}
            type="text"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            autoFocus
        />
    </InputContainer>
));

export default Input;