

// loader

const showLoader = ()=>{
    document.getElementById('loader').classList.remove('hidden')
    document.getElementById('vocabulary-section').classList.add('hidden')
  }
  // showLoader
  const hideLoader = ()=>{
    document.getElementById('loader').classList.add('hidden')
    document.getElementById('vocabulary-section').classList.remove('hidden')
  }

//** */ remove active class
    
function removeActiveClass(){
    const activeButtons = document.getElementsByClassName("active");
    for(let btn of activeButtons){
        btn.classList.remove("active")
    }
}





// 
//**loadButtons  section*/

const loadButtons  = async()=>{
    const response = await fetch("https://openapi.programming-hero.com/api/levels/all")
    // console.log(response)
    const data = await response.json()
    showLoadButtons(data.data)
}



const showLoadButtons =(levels)=>{
    // console.log(data)
    const buttonContainer = document.getElementById("button-container")
    levels.forEach(level => {
        //  console.log(level)
         
         const button = document.createElement("button")
         button.innerHTML =`
           <a id="btn-${level.level_no}" onclick="loadLevelCategory(${level.level_no})" class="btn border-2 border-blue-600 hover:bg-blue-600 hover:text-white text-blue-500"><i class="fa-solid fa-book-open"></i>Lesson-${level.level_no}</a>
         `;
         buttonContainer.appendChild(button)
    });
   
}








// bularies card section

const loadVocabularies = async()=>{
    
    const response = await fetch("https://openapi.programming-hero.com/api/words/all")
    const data = await response.json()
    displayVocabularies(data.data)
}

// modal section

const loadLearnDetails=(learnId)=>{
   
    console.log(learnId)
    const url = `https://openapi.programming-hero.com/api/word/${learnId}`
    fetch(url)
    .then((res) =>res.json() )
    .then((data) =>{
        displayLearnDetails(data.data)
    } )
}

// modal display

// const displayLearnDetails=(data)=>{
//     console.log(data)
// }


const displayLearnDetails = (data) => {
    document.getElementById("modal-word").innerHTML = 
        `${data.word || "শব্দ পাওয়া যায়নি"} 
        <span class="text-gray-500 text-xl">
            <i class="fa-solid fa-microphone text-blue-600 text-xl"></i> 
            ${data.pronunciation || "উচ্চারণ পাওয়া যায়নি"}
        </span>`;

    document.getElementById("modal-meaning").innerText = data.meaning || "অর্থ পাওয়া যায়নি";
    document.getElementById("modal-sentence").innerText = data.sentence || "উদাহরণ পাওয়া যায়নি";

    
    let synonymsContainer = document.getElementById("modal-synonyms");
    synonymsContainer.innerHTML = ""; 
    if (data.synonyms && data.synonyms.length > 0) {
        data.synonyms.forEach(synonym => {
            let span = document.createElement("span");
            span.innerText = synonym;
            span.classList = "bg-gray-200 px-3 py-1 rounded-md";
            synonymsContainer.appendChild(span);
        });
    } else {
        synonymsContainer.innerHTML = `<span class="text-gray-500">সমার্থক শব্দ পাওয়া যায়নি</span>`;
    }


    document.getElementById("learnModal").classList.remove("hidden");
};


const closeModal = () => {
    document.getElementById("learnModal").classList.add("hidden");
};







// displayVocabularies





const displayVocabularies = (words) => {
    const bulariesContainer = document.getElementById("bularies-card");

    if (words.length == 0) {
        bulariesContainer.innerHTML = `
        <div class="col-span-full text-center flex flex-col justify-center items-center py-10">
            <img class="w-[150px]" src="./assets/alert-error.png" alt="">
            <p class="text-lg">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-2xl">নেক্সট Lesson এ যান</h2>
        </div>`;
        hideLoader()
        return;
    }

    bulariesContainer.innerHTML = ""; 

    words.forEach(word => {
        const wordCard = document.createElement("div");
        wordCard.classList.add(..."card bg-base-100 card-md shadow-sm p-5 border".split(" "));

        
        const meaningText = word.meaning ? word.meaning : "অর্থ নেই";
        const pronunciationText = word.pronunciation ? word.pronunciation : "অর্থ নেই";

        wordCard.innerHTML = `
            <div class="text-center space-y-3">
                <h2 class="text-2xl font-bold text-blue-600">${word.word}</h2> <!-- Word দেখানোর জন্য -->
                <p class="text-xl font-semibold text-gray-700">Meaning / Pronunciation</p>
                <p class="text-lg font-medium">${meaningText} / ${pronunciationText}</p>
            </div>

            <!-- icon container  -->
            <div class="flex justify-between items-center my-5 w-10/12 mx-auto">
                <div>
                    <i onclick="loadLearnDetails('${word.id}')" class="fa-solid fa-info bg-gray-100 py-2 px-4 text-xl rounded-md cursor-pointer"></i>
                </div>
                <div>
                    <i class="fa-solid fa-volume-xmark bg-gray-100 py-2 px-3 text-xl rounded-md cursor-pointer"></i>
                </div>
            </div>
        `;

        bulariesContainer.appendChild(wordCard);
    });
    hideLoader()
};




// smooth scroll


const scrollToSection =(sectionId)=>{
    const section = document.getElementById(sectionId)
    if(section){
        section.scrollIntoView({behavior: "smooth"})
    }
}



// smooth learn



document.getElementById("learn-btn").addEventListener("click", function (event) {
    event.preventDefault(); 

    document.getElementById("vocabulary-section").scrollIntoView({
        behavior: "smooth"
    });
});





// active class

const loadLevelCategory = (id) => {
    // console.log(id);
    showLoader()
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        
        removeActiveClass();
        
        // Add active class 
        const clickButton = document.getElementById(`btn-${id}`);
        clickButton.classList.add("active");
 
        
        displayVocabularies(data.data);
 
        // Hide the lesson alert as level has been selected
        const lessonAlert = document.getElementById("lesson-alert");
        if (lessonAlert) {
          lessonAlert.style.display = "none"; 
        }
        const bulariesContainer = document.getElementById("bularies-card");
        bulariesContainer.style.display = "grid";
      });
 };
 


loadVocabularies()

loadButtons ()