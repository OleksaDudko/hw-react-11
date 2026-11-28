import styled from "styled-components"

export const Form = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
`

export const Input = styled.input`
  padding: 8px;
  flex: 1;
`

export const Button = styled.button`
  padding: 8px 15px;
  background: #4caf50;
  color: white;
  border: none;
  cursor: pointer;

  &:hover {
    background: #388e3c;
  }
`