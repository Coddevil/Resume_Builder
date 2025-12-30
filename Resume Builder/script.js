const nameInput = document.getElementById("name")
const dobInput = document.getElementById("dob")
const emailInput = document.getElementById("email")
const mobileInput = document.getElementById("mobile")
const locationInput = document.getElementById("location")
const summaryInput = document.getElementById("summary")
const activitiesInput = document.getElementById("activities")

const githubInput = document.getElementById("github")
const portfolioInput = document.getElementById("portfolio")
const linkedinInput = document.getElementById("linkedin")

const pName = document.getElementById("pName")
const pContact = document.getElementById("pContact")
const pSummary = document.getElementById("pSummary")
const pActivities = document.getElementById("pActivities")
const pSkills = document.getElementById("pSkills")
const pLinks = document.getElementById("pLinks")
const pEducation = document.getElementById("pEducation")
const pProjects = document.getElementById("pProjects")
const pAchievements = document.getElementById("pAchievements")
const pPhoto = document.getElementById("pPhoto")

function buildLink(url) {
  if (!url.startsWith("http")) url = "https://" + url
  return `<a href="${url}" target="_blank">${url}</a>`
}

function updatePreview() {
  pName.textContent = nameInput.value
  pContact.textContent = [
    dobInput.value,
    emailInput.value,
    mobileInput.value,
    locationInput.value
  ].filter(Boolean).join(" | ")

  pSummary.textContent = summaryInput.value
  pActivities.textContent = activitiesInput.value

  pLinks.innerHTML = [
    githubInput.value && buildLink(githubInput.value),
    portfolioInput.value && buildLink(portfolioInput.value),
    linkedinInput.value && buildLink(linkedinInput.value)
  ].filter(Boolean).join(" || ")
}

document.querySelectorAll("input, textarea").forEach(el =>
  el.addEventListener("input", updatePreview)
)

document.getElementById("colorPicker").oninput = e =>
  document.documentElement.style.setProperty("--accent", e.target.value)

document.getElementById("template").onchange = e =>
  document.getElementById("resume").className = "preview " + e.target.value

document.getElementById("photo").onchange = e => {
  const reader = new FileReader()
  reader.onload = () => pPhoto.src = reader.result
  reader.readAsDataURL(e.target.files[0])
}

function addEducation() {
  const input = document.createElement("input")
  input.placeholder = "Degree / Institution / Year"
  input.oninput = () => {
    pEducation.innerHTML = ""
    document.querySelectorAll("#educationList input").forEach(i => {
      if (i.value.trim()) {
        const li = document.createElement("li")
        li.textContent = i.value
        pEducation.appendChild(li)
      }
    })
  }
  document.getElementById("educationList").appendChild(input)
}

function addProject() {
  const input = document.createElement("input")
  input.placeholder = "Project Title – Description"
  input.oninput = () => {
    pProjects.innerHTML = ""
    document.querySelectorAll("#projectList input").forEach(i => {
      if (i.value.trim()) {
        const li = document.createElement("li")
        li.textContent = i.value
        pProjects.appendChild(li)
      }
    })
  }
  document.getElementById("projectList").appendChild(input)
}

function addAchievement() {
  const input = document.createElement("input")
  input.placeholder = "Achievement / Award / Certification"
  input.oninput = () => {
    pAchievements.innerHTML = ""
    document.querySelectorAll("#achievementList input").forEach(i => {
      if (i.value.trim()) {
        const li = document.createElement("li")
        li.textContent = i.value
        pAchievements.appendChild(li)
      }
    })
  }
  document.getElementById("achievementList").appendChild(input)
}

const skillList = [
  "Python","Java","C","C++","JavaScript","HTML","CSS","React","Node.js",
  "Machine Learning","Deep Learning","Data Science","Data Analysis",
  "NumPy","Pandas","TensorFlow","Keras","CNN","NLP",
  "SQL","MySQL","MongoDB","PostgreSQL",
  "Git","GitHub","Linux","Docker","AWS",
  "Power BI","Excel","Tableau",
  "REST API","Flask","Django",
  "Jupyter Notebook","VS Code","OpenCV","Matplotlib","Seaborn"
]

const skillOptions = document.getElementById("skillOptions")
const selectedSkillsBox = document.getElementById("selectedSkills")
const selectedSkills = new Set()

skillList.forEach(skill => {
  const div = document.createElement("div")
  div.textContent = skill
  div.onclick = () => {
    selectedSkills.has(skill)
      ? selectedSkills.delete(skill)
      : selectedSkills.add(skill)
    div.classList.toggle("active")
    renderSkills()
  }
  skillOptions.appendChild(div)
})

selectedSkillsBox.onclick = () =>
  skillOptions.style.display =
    skillOptions.style.display === "block" ? "none" : "block"

document.addEventListener("click", e => {
  if (!document.getElementById("skillDropdown").contains(e.target)) {
    skillOptions.style.display = "none"
  }
})

function renderSkills() {
  selectedSkillsBox.innerHTML = ""
  if (selectedSkills.size === 0) {
    selectedSkillsBox.innerHTML =
      `<span class="placeholder">Select skills</span>`
  } else {
    selectedSkills.forEach(skill => {
      const tag = document.createElement("div")
      tag.className = "skill-tag"
      tag.innerHTML = `${skill} <span>×</span>`
      tag.querySelector("span").onclick = () => {
        selectedSkills.delete(skill)
        document.querySelectorAll(".skill-options div")
          .forEach(d => d.textContent === skill && d.classList.remove("active"))
        renderSkills()
      }
      selectedSkillsBox.appendChild(tag)
    })
  }
  pSkills.textContent = [...selectedSkills].join(" | ")
}

function downloadPDF() {
  html2canvas(document.getElementById("resume"), { scale: 2 }).then(canvas => {
    const img = canvas.toDataURL("image/png")
    const { jsPDF } = window.jspdf
    const pdf = new jsPDF("p","mm","a4")
    const w = pdf.internal.pageSize.getWidth()
    const h = (canvas.height * w) / canvas.width
    pdf.addImage(img, "PNG", 0, 0, w, h)
    pdf.save("resume.pdf")
  })
}
