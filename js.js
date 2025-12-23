let parent = document.querySelector(`.parent`);

fetch(`/data.json`)
  .then((e) => e.json())
  .then((q) => {
    for (let i = 0; i < q.length; i++) {
      let content = document.createElement(`div`);
      content.setAttribute(`class`, `content`);

      // ____________________
      let img = document.createElement(`img`);
      img.setAttribute(`src`, q[i].logo);

      content.appendChild(img);
      // ____________________
      let h3 = document.createElement(`h3`);
      h3.textContent = q[i].name;

      content.appendChild(h3);
      // ____________________
      let p = document.createElement(`p`);
      p.textContent = q[i].description;

      content.appendChild(p);
      // ____________________
      let button = document.createElement(`button`);
      button.textContent = `Remove`;
      button.setAttribute(`class`, `Remove`);

      content.appendChild(button);
      // ____________________________________________________________________
      let swutch = document.createElement(`div`);
      swutch.setAttribute(`class`, `swutch`);

      let span = document.createElement(`span`);

      if (q[i].isActive === true) {
        swutch.setAttribute(`class`, `swutch ActiveSW`);
        span.setAttribute(`class`, `ActiveSP`);

        content.classList.add(`active`);
      } else {
        swutch.setAttribute(`class`, `swutch InactiveSW`);
        span.setAttribute(`class`, `InactiveSP`);
        content.classList.add(`notactive`);
      }
      swutch.appendChild(span);
      content.appendChild(swutch);
      // ____________________________________________________________________

      parent.appendChild(content);
    }
  })
  .then(() => {
    let swutch = document.querySelectorAll(`.swutch`);
    let span = document.querySelectorAll(`.swutch span`);
    let content = document.querySelectorAll(`.content`);

    for (let i = 0; i < swutch.length; i++) {
      swutch[i].addEventListener(`click`, function () {
        if (swutch[i].classList.value.includes(`InactiveSW`)) {
          swutch[i].setAttribute(`class`, `swutch ActiveSW`);
          span[i].setAttribute(`class`, `ActiveSP`);
        } else {
          swutch[i].setAttribute(`class`, `swutch InactiveSW`);
          span[i].setAttribute(`class`, `InactiveSP`);
        }

        if (content[i].classList.contains(`active`)) {
          content[i].classList.replace(`active`, `notactive`);
        } else {
          content[i].classList.replace(`notactive`, `active`);
        }
      });
    }
  })
  .then(() => {
    let All = document.querySelector(`.AllLi`);
    let Active = document.querySelector(`.ActiveLi`);
    let Inactive = document.querySelector(`.InactiveLi`);

    let content = document.querySelectorAll(`.content`);

    All.addEventListener(`click`, () => {
      All.classList.add(`red`);

      if (Active.classList.contains(`red`)) {
        Active.classList.remove(`red`);
      }
      if (Inactive.classList.contains(`red`)) {
        Inactive.classList.remove(`red`);
      }

      for (let i = 0; i < content.length; i++) {
        if (
          content[i].classList.contains(`notactive`) ||
          content[i].classList.contains(`active`)
        ) {
          content[i].style.display = "grid";
        }
      }
    });

    Active.addEventListener(`click`, () => {
      Active.classList.add(`red`);

      if (All.classList.contains(`red`)) {
        All.classList.remove(`red`);
      }
      if (Inactive.classList.contains(`red`)) {
        Inactive.classList.remove(`red`);
      }

      for (let i = 0; i < content.length; i++) {
        if (content[i].classList.contains(`active`)) {
          content[i].style.display = "grid";
        } else {
          content[i].style.display = "none";
        }
      }
    });

    Inactive.addEventListener(`click`, () => {
      Inactive.classList.add(`red`);

      if (All.classList.contains(`red`)) {
        All.classList.remove(`red`);
      }
      if (Active.classList.contains(`red`)) {
        Active.classList.remove(`red`);
      }

      for (let i = 0; i < content.length; i++) {
        if (content[i].classList.contains(`notactive`)) {
          content[i].style.display = "grid";
        } else {
          content[i].style.display = "none";
        }
      }
    });
  })
  .then(() => {
    let Remove = document.querySelectorAll(`.Remove`);
    let content = document.querySelectorAll(`.content`);

    for (let i = 0; i < Remove.length; i++) {
      Remove[i].addEventListener(`click`, () => {
        content[i].remove();
      });
    }
  });

let sunMoon = document.querySelector(`.control span`);

sunMoon.addEventListener(`click`, function () {
  let photo = document.querySelector(`.control span img`);

  let root = document.querySelector(`:root`);

  if (photo.attributes.src.value === `/assets/images/icon-sun.svg`) {
    photo.style.transform = `rotate(360deg)`;
    photo.attributes.src.value = `/assets/images/icon-moon.svg`;

    root.style.cssText = `
    
    --bodyColor: linear-gradient(180deg, hsl(217, 61%, 90%) 0%, hsl(217, 61%, 90%) 100%);
    --controlColor: hsl(200, 60%, 99%);
    --RemoveHoverColor:hsl(226, 62%, 29%);
    --logoColor: hsl(227, 75%, 14%);

    --redColor: hsl(3, 71%, 56%);
    --redTextColor: hsla(0, 0%, 94%, 1.00);
    --redHoverColor: hsl(3, 83%, 65%);

    --spanColor:hsl(0, 0%, 78%);
    --spanHoverColor:hsla(0, 0%, 88%, 1.00);

    --liColor:hsl(226, 25%, 17%);
    --liBackgroundColor:hsl(200, 60%, 99%);
    --liHoverColor: hsl(226, 18%, 34%);

    --h2Color : hsl(226, 25%, 17%);

    --h3Color : hsl(226, 25%, 17%);

    --contentColor: hsl(200, 60%, 99%) ;
    --contentBorderColor: hsl(0, 0%, 78%);

    --pColor: hsl(226, 11%, 37%) ;

    --buttonTextBorderColor: hsl(225, 23%, 24%);

    --buttonBackgrounColor: hsl(0, 0%, 93%);

    
    `;
  } else if (photo.attributes.src.value === `/assets/images/icon-moon.svg`) {
    photo.style.transform = `rotate(0deg)`;
    photo.attributes.src.value = `/assets/images/icon-sun.svg`;

    root.style.cssText = `
    
    --bodyColor: linear-gradient(180deg, #040918 0%, #091540 100%);
    --controlColor: hsl(225, 23%, 24%);
    --RemoveHoverColor:hsl(226, 62%, 29%);
    --logoColor: white;

    --redColor: hsl(3, 71%, 56%);
    --redTextColor: hsl(227, 75%, 14%);
    --redHoverColor: hsl(3, 83%, 65%);

    --spanColor:hsl(226, 11%, 37%) ;
    --spanHoverColor:hsl(225, 19%, 37%) ;

    --liColor:hsl(0, 0%, 78%);
    --liBackgroundColor:hsl(225, 23%, 24%);
    --liHoverColor: hsl(226, 18%, 34%);

    --h2Color : white;

    --h3Color : white;

    --contentColor: hsl(226, 25%, 17%) ;
    --contentBorderColor: hsl(225, 23%, 24%) ;

    --pColor: hsl(0, 0%, 78%) ;

    --buttonTextBorderColor: hsl(0, 0%, 78%)
    
    `;
  }
});
