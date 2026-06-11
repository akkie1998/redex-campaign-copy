import styled from "styled-components";
export const MainWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  max-height: max-content;
  overflow: scroll;
  flex-direction: row;
  background-color: #F7F8F8;
`;
export const SideBar = styled.div`
  .side-bar {
    box-shadow: -23px 0px 93px #0000001a;
    background-color: #fff;
    min-height: 100vh;
    max-height: max-content;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavLinks = styled.div`
  width: 100%;
  gap: 10px;
  justify-content: flex-start;
  margin: 2.5vh 0 0 0;
  cursor: pointer;
`;

