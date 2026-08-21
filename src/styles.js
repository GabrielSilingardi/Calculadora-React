import styled from 'styled-components';

export const Container = styled.div({
    width: '100%',
    height: '100vh',
    backgroundColor: '#1E2227',

    display: 'flex',
    alignItems: 'center',      
    justifyContent: 'center'   
});

export const Content = styled.div({
    backgroundColor: '#1E2227',
    width: '30%',
    borderRadius: '20px',       
    overflow: 'hidden'
});

export const Row = styled.div({
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    flexDirection: 'row',                 
    justifyContent: 'space-between',      
    alignItems: 'center'                  
});

export const Column = styled.div({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center'
});