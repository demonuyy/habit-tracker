function agregarHabito() {

    let habitInput = document.getElementById('habit-input').value;

    if (habitInput === ""){
        alert("Por favor, ingresa un hábito.");
        return;
    }

    let habitLi = document.createElement('li');
    habitLi.textContent = habitInput + " ";

    let deleteButton = document.createElement('button');
    deleteButton.style.color = "black"; deleteButton.style.backgroundColor = "lightcoral";
    deleteButton.textContent = "Eliminar";
    deleteButton.onclick = function() { habitLi.remove();
    contarHabitos()
    };

    habitLi.appendChild(deleteButton);

    let completeButton = document.createElement('button');
    completeButton.style.color = "black"; completeButton.style.backgroundColor = "lightblue";
    completeButton.textContent = "Completar";
    completeButton.onclick = function() {habitLi.classList.toggle("completado"); 
    
    if (habitLi.classList.contains("completado")) {
    completeButton.textContent = "Desmarcar";
    }else {
    completeButton.textContent = "Completar";
    }
        
    actualizarContador()
    };

    habitLi.appendChild(completeButton);

    document.getElementById('habits-list').appendChild(habitLi);
    document.getElementById('habit-input').value = "";

    contarHabitos();
}

function contarHabitos() {
    let habitCount = document.getElementById('habits-list').children.length;
    document.getElementById('habit-count').textContent =
    "Número de hábitos: " + habitCount;
    
    actualizarContador() 
}

function actualizarContador() {
    let habitos = document.querySelectorAll("#habits-list li");
    let completados = document.querySelectorAll("#habits-list .completado");
    let porcentaje = (completados.length / habitos.length) * 100;


    if (habitos.length === 0) {
    porcentaje = 0
    }

    document.getElementById("progreso").textContent =
    Math.round(porcentaje) + "%";
  
    if (porcentaje <= 25){
        document.getElementById("progreso").textContent = Math.round(porcentaje) + "% - Buen comienzo.";
    }else if (porcentaje <= 50){
        document.getElementById("progreso").textContent = Math.round(porcentaje) + "% - Vas por la mitad.";
    }else if (porcentaje <= 75){
        document.getElementById("progreso").textContent = Math.round(porcentaje) + "% - ¡Ya casi!";
    }else{
        document.getElementById("progreso").textContent = Math.round(porcentaje) + "% - ¡Todos los hábitos completados! 🎉";
    }
}   


