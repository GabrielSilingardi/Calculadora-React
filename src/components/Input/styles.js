import styled from 'styled-components';

export const InputContainer = styled.div({
    width: "100%",
    height: "75px",

    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",

    fontSize: "24px",
    fontFamily: 'Roboto',
    

    "input": {
        width: "100%",
        height: "75px",
        backgroundColor: "#31363d",
        border: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        padding: "0 10px",
        fontSize: "24px",
        fontFamily: 'Roboto',
        textAlign: "right",
        color: "#ffffff",
    }
})