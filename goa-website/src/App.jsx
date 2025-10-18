//import { useState } from 'react'
import './App.css'
//import { Link } from 'react-router'
import Header from './components/header.jsx'

function App() {
  return (
    <>
      <Header title="Goal Oriented Academy" subtitle="yes"/>
      <main className=' mt-30 p-10 flex justify-around'>

        {/* main text and img */}
        <p className=' w-3xl '>Goal Oriented Academy საქართველოში ყველაზე სანდო აკადემიაა, რომელიც დაგისახავს მიზნებს და დაგეხმარება მათ მიღწევაში.
აქ შეგიძლია შეისწავლოთ პროგრამირება, გრაფიკული დიზაინი, filmmaking და რობოტიკა. 
ასევე შეიძენ საუკეთესო მეგობრებს რომლებიც ორიენტირებულნი არიან წარმატებაზე და სხვების დახმარებაზე.
GOA-ში ზრუნავენ ბავშვის როგორც გონებრივ, ასევე ფიზიკურ განვითარებაზე.
იმართება გასვლითი ღონისძიებები ბუნებაში, რათა ბავშვებმა უკეთ
გაიცნონ ერთმანეთი და ბუნება.</p>
        <img className=' img1 rounded-2xl border-3 aspect-auto w-1/4' src="https://static.vecteezy.com/system/resources/thumbnails/001/218/548/small/computer-hacking-code.jpg" alt="img" />
      </main>
      
      <footer className=' mt-20 p-5 text-center'>
        <p className=' footerText'>© Goal Oriented Academy. All rights reserved.</p>
        <p className=' footerText'>for more information call:<i> 551 13 40 41</i>, or contact us in facebook: <b><u><a href="https://www.facebook.com/nika11keshelava">link1</a></u></b> or <b><u><a href="https://www.facebook.com/keshka11">link2</a></u></b></p>
        <p className=' footerText'>for registration go to the link: <b><u><a href="https://www.youtube.com/watch?v=GXc3jbyiKCM&t=1s">registration guide</a></u></b> and follow the instuctions</p>
      </footer>
    </>
  )
}

export default App