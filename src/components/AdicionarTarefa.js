import { useState } from "react"

function AdicionarTarefa(){
    const [tarefa,settarefa] = useState();
    const [addTarefa,setAddTarefa] = useState([])

    function enviarTarefa(){
      if(tarefa === ''){
        alert("Opa!,Precisa digitar uma tarefa para começar")
      }else{
          setAddTarefa([...addTarefa,tarefa])
      settarefa('')
      }
    
    }

    function excluirTarefa(index){
       const novaLista = addTarefa.filter((_, i) => i !== index) // remove só o clicado
    setAddTarefa(novaLista)
    }

    return(
      <>
                <div className="adicionarTarefas">
                <input type="text" className="localTarefa"placeholder="Digite uma Tarefa" value={tarefa} onChange={(e) => settarefa(e.target.value)}/>
                <button onClick={enviarTarefa} className="botaoEnviar">Enviar</button>
                  </div>

                <div className="excluirTarefas">
                  {addTarefa.map((tarefinha,index) =>(
                    <li className="aTarefa" key={index}>{tarefinha} 
                      <button onClick={()=>excluirTarefa(index)} className="botaoExcluir" >Excluir</button>
                     </li>
                  ))}
                </div>
   </>
   )
}
export default AdicionarTarefa