export class Componente {
    //metodos    
    constructor(idSelector,estadoInicial={})
    {
        this.contenedor= document.getElementById(idSelector);
        this.estado =estadoInicial;

    }   
    //actualizar y refrescar la vista atuomáticamente 
    establecerEstado(nuevoEstado){
        this.estado ={...this.estado,...nuevoEstado};
        this.render()
        
    }
    render(){
        if(this.contenedor)
        {
            this.contenedor.innerHTML=this.html();
        }
    }
    html()
    {
        return '';
    }
    despuesDeRender(){
        
    }
}