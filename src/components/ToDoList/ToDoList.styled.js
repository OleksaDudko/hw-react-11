import styled from "styled-components"

export const List = styled.ul`
  padding: 0;
  list-style: none;
`

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  padding: 10px;
  background: white;
  border: 1px solid #ddd;
`

export const Text = styled.p`
  flex: 1;
  text-decoration: ${props => props.$completed ? 'line-through' : 'none'};
`

export const Button = styled.button`
  padding: 5px 10px;
  background: #e74c3c;
  color: white;
  border: none;
  cursor: pointer;
`