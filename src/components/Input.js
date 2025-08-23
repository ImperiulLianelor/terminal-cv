import React from 'react';
import styled, { keyframes } from 'styled-components';

const blinkAnimation = keyframes`
  50% { opacity: 0; }
`;

const LoadingText = styled.span`
  margin-left: 10px;
  color: ${({ theme }) => theme.colors.yellow};
  animation: ${blinkAnimation} 1.5s step-end infinite;
`;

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

// --- FIX: Add 'username' to the list of props here ---
const Input = React.forwardRef(({ value, onChange, onKeyDown, isLoading, username }, ref) => (
    <InputContainer>
        {/* --- FIX: Use the 'username' prop in the prompt --- */}
        <Prompt>{username}@portfolio:~$</Prompt>
        <StyledInput
            ref={ref}
            type="text"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            autoFocus
            disabled={isLoading}
        />
        {isLoading && <LoadingText>fetching data...</LoadingText>}
    </InputContainer>
));

export default Input;