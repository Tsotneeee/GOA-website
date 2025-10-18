import Header from './header.jsx'
import './courses.css'
import { useState, useEffect } from 'react'

function Courses() {
  const [webDev, setWebDev] = useState(() => localStorage.getItem('webDevSelected') == 'true')
  const [graphicDesign, setGraphicDesign] = useState(() => localStorage.getItem('graphicDesignSelected') == 'true')
  const [robotics, setRobotics] = useState(() => localStorage.getItem('roboticsSelected') == 'true')
  const [gameDev, setGameDev] = useState(() => localStorage.getItem('gameDevSelected') == 'true')

  useEffect(() => { // change localstorage
    try {
      localStorage.setItem('webDevSelected', webDev ? 'true' : 'false')
      localStorage.setItem('graphicDesignSelected', graphicDesign ? 'true' : 'false')
      localStorage.setItem('roboticsSelected', robotics ? 'true' : 'false')
      localStorage.setItem('gameDevSelected', gameDev ? 'true' : 'false')
    } catch {
      // ignore storage errors
    }
  }, [webDev, graphicDesign, robotics, gameDev])

  return (
    <>
      <Header title="Courses" />
      <main className="mt-30 p-20">
        <h3 className=' text-2xl'>ჩვენს აკადემიაში შეისწავლით python, html css , git github, javascript, react, django, mysql, artificial intelligence.</h3><br /><br></br>
        <div className=' flex justify-between'>
          <p className='m-10 w-202'>
          <b>1)</b> ალგორითმები, C++ და ხელოვნური ინტელექტი ამ კურსის გავლის შემდეგ
თქვენ იქნებით ჩვეულებრივ პროგრამისტთან შედარებით 10 თავით მაღლა, გეცოდინებათ
ალგორითმები და ღრმა პროგრამირების ენები და მზად იქნებით გაიაროთ ნებისმიერი TOP
კომპანიის ტექნიკური გასაუბრება, როგორებიცაა ( google, microsoft, facebook, youtube )
<br /><br /><br />
გაკვეთილები ჩატარდება კვირაში ორჯერ, თვიური ფასი: 290 ლარი (აქედან 100 ლარით სწავლა
დაგიფინანსდებათ GOA_ს ბიუჯეტიდან, თქვენ გადაიხდით 190 ლარს) .
კურსის ხანგრძლივობა 2 წელი
კურსი დაიწყება 20 იანვარს ორშაბათს და პარასკევს 21:00---23:00
<br /><br /><br />
<b>2)</b> GOA-ს რობოტიკისა და ელექტრული ინჟინერიის კურსი, arduino
კურსი დაიწყება 23 თებერვალს გაკვეთილი იქნება კვირას 21:00 --- 23:00 პერიოდში ჩატარდება კვირაში ერთხელ,
<br /><br />
თვიური ფასი: 170 ლარი.
ხანგრძლივობა 1 წელი
<br /><br /><br />

<b>3)</b> GOA-ს თამაშების შექმნის კურსი ( game development ) ჩატარდება კვირაში ერთხელ,
თვიური ფასი: 170 ლარი. ხანგრძლივობა 2 წელი
კურსი დაიწყება 23 თებერვალს გაკვეთილი იქნება კვირას 18:30-----21:00 პერიოდში
<br /><br /><br />

<b>4)</b> GOA-ს გრაფიკული დიზაინის კურსი
ჩატარდება კვირაში ორჯერ, თვიური ფასი: 290 ლარი. ხანგრძლივობა 6 თვე.
          </p>
          <img className='mt-20 borderPreset w-110 h-80' src="/coding_img2.jpg" alt="img cant load" />
        </div>
        <div>
          <p>მონიშნეთ რომელ კურშიც ხართ დაინტერესებული:</p><br />
          <form className="p-4 inline-block Form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="webDev">
              ვებ პროგრამირება
            </label>
            <input id="webDev" className="ml-28.5" type="checkbox" name="webDev" checked={webDev} onChange={() => setWebDev((prev) => !prev)} />
            <br />

            <label htmlFor="graphicDesign">
              გრაფიკული დიზაინი
            </label>
            <input id="graphicDesign" className="ml-20.5" type="checkbox" name="graphicDesign" checked={graphicDesign} onChange={() => setGraphicDesign((prev) => !prev)} /><br />

            <label htmlFor="robotics">რობოტიკა</label>
            <input id="robotics" className="ml-47" type="checkbox" name="robotics" checked={robotics} onChange={() => setRobotics((prev) => !prev)} /><br />

            <label htmlFor="gameDev">თამაშების დეველოპმენტი</label>
            <input id="gameDev" className="ml-10" type="checkbox" name="gameDev" checked={gameDev} onChange={() => setGameDev((prev) => !prev)} /><br />
          </form>
        </div>
      </main>
    </>
  )
}

export default Courses