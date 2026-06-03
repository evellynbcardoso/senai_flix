import styled from 'styled-components'
import filme1 from '../../imagens/filme1.png'
import filme2 from '../../imagens/filme2.png'
import filme3 from '../../imagens/filme3.png'
import filme4 from '../../imagens/filme4.png'
import filme5 from '../../imagens/filme5.png'
import filme6 from '../../imagens/filme6.png'
import filme7 from '../../imagens/filme7.png'

const lancamentos = [
    { nome: 'Os decendentes ', id: 1, src: filme1 },
    { nome: 'Os decendentes 2', id: 2, src: filme2 },
    { nome: 'Os decendentes 3', id: 3, src: filme3 },
    { nome: 'Como eu era antes de você', id: 4, src: filme4 },
    { nome: 'Continencia ao amor ', id: 5, src: filme5 },
    { nome: 'Como mágia', id: 6, src: filme6 },
    { nome: 'Minions', id: 7, src: filme7 }
]

const LancamentosContainer = styled.section`
background-color: #f5f5f5;
padding: 50px 0;
text-align: center;
`

const Titulo = styled.h2`
color: #111;
font-size: 32px;
`

const Filmes = styled.div`
display: flex;
justify-content: center;
gap: 30px;
flex-wrap: wrap;
`

const FilmeCard = styled.div`
background-color: #fff;
width: 180px;
padding: 20px;

border-radius: 10px;
`

const Capa = styled.img`
width: 100px;
`

function UltimosLancamentos() {
    return (
        <LancamentosContainer>
            <Titulo>Últimos Lançamentos</Titulo>
            <Filmes>
                {lancamentos.map(filme => (
                    <FilmeCard>
                        <Capa src={filme.src} alt={filme.nome} />
                        <p>{filme.nome}</p>
                    </FilmeCard>
                ))}
            </Filmes>
        </LancamentosContainer>
    )
}
export default UltimosLancamentos