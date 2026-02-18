//hid the add new button when you click filter button
function showFilter(){
	
    let filter = document.getElementById("filterContent");
    let newContent = document.getElementById("newContent");
	
    filter.style.display = "block";
    newContent.style.display = "none";
}

function showAddNew(){
	
    let filter = document.getElementById("filterContent");
    let newContent = document.getElementById("newContent");
	
    filter.style.display = "none";
    newContent.style.display = "flex";
}

function filterArticles(){
	
    let filteredOpinion = document.getElementById("opinionCheckbox").checked;
    let filteredRecipe = document.getElementById("recipeCheckbox").checked;
    let filteredUpdate = document.getElementById("updateCheckbox").checked;
	
    let opinion = document.getElementsByClassName("opinion");
    let recipe = document.getElementsByClassName("recipe");
    let update = document.getElementsByClassName("update");
	
	//includes new added articles
	for (let article of opinion){ 
		if (filteredOpinion == 1)
			article.style.display = "block";
		
		else
			article.style.display = "none";
	}
	
	for (let article of recipe){ 
		if (filteredRecipe == 1)
			article.style.display = "block";
		
		else
			article.style.display = "none";
	}
	
	for (let article of update){ 
		if (filteredUpdate == 1)
			article.style.display = "block";
		
		else
			article.style.display = "none";
	}
}

function addNewArticle(){
	
	let opinionChecked = document.getElementById("opinionRadio").checked;
	let recipeChecked = document.getElementById("recipeRadio").checked;
    let updateChecked = document.getElementById("lifeRadio").checked;
	
    let title = document.getElementById("inputHeader").value;
    let text = document.getElementById("inputArticle").value;
    let type;
	
	//<span class="marker"></span>
    let marker = document.createElement("span");
    marker.className = "marker";
	
    if (opinionChecked == 1){
		type = "opinion";
		marker.innerHTML = "Opinion"
	}
	
    else if (recipeChecked == 1){
        type = "recipe";
        marker.innerHTML = "Recipe";
    }
	
    else if (updateChecked == 1){
        type = "update";
        marker.innerHTML = "Update";
    }
	
    let newArticle = document.createElement("article");
    newArticle.className = type;
	
    let h = document.createElement("h2");
    let p = document.createElement("p");
    h.innerHTML = title;
    p.innerHTML = text;
	
    newArticle.appendChild(marker);
    newArticle.appendChild(h);
    newArticle.appendChild(p);
	
    let articleList = document.getElementById("articleList");
    articleList.appendChild(newArticle);
}