import styled from 'styled-components';

export const ButtonContainer = styled.button({
    padding: "20px",
    border: "1px solid #1E2227",
    backgroundColor: "#00AAF0",
    color: "#FFFFFF",
    fontSize: "24px",
    fontWeight: "700",
    
    "&:hover": {
        opacity: 0.6,
    },

    
    "&.clear": {
        gridColumn: "span 2",
    }
})