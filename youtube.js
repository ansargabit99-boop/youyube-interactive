document.querySelector('.menu-icon').addEventListener('click',()=>{
    document.querySelector('.sidebar').classList.toggle('sidebar-show')
})
document.querySelector('.music').addEventListener('click',()=>{
    document.querySelector('.video-grid1').classList.toggle('grid1-show')
     document.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('active')
    })
    document.querySelector('.music').classList.toggle('active')

    document.querySelector('.video-grid').classList.toggle('grid')
})
document.querySelector('.all').addEventListener('click',()=>{
      document.querySelector('.video-grid1').classList.toggle('grid1-show')
     document.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('active')
    })
    document.querySelector('.chip').classList.toggle('active')
    document.querySelector('.video-grid').classList.toggle('grid')
})
document.querySelector('.games').addEventListener('click', () => {
    document.querySelector('.video-grid2').classList.toggle('grid2-show')
    document.querySelector('.video-grid1').classList.remove('grid1-show')
    document.querySelector('.video-grid').classList.toggle('grid')

    document.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('active')
    })

    document.querySelector('.games').classList.toggle('active')
})
document.querySelector('.video').addEventListener('click',()=>{
    document.querySelector('.menu-box').classList.toggle('menu-box-s')
})
