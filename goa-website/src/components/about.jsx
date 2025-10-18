import Header from './header.jsx'

function AboutUs() {
  return (
    <>
      <Header title="About Us"/> {/* header (title, icon, navbar) */}
      <main className=' flex justify-around mt-30 p-10 '>
        <div className=' w-215 '> {/* text and author name */}
          <p>"ჩემმა დიდმა ბაბუმ 100 წლის წინ საკუთარ სახლში გახსნა სკოლა და ათასობით ახალგაზრდა გაანათლა.
დღეს მეც ღირსეულად მივუყვები ჩემი წინაპრების გზას და დიდი შემართებით ვაშენებ GOA-ს აკადემიას.
ჩემი მიზანია ყველა ბავშვი დავაინტერესო ტექნოლოგიებით, პროგრამირებითა და ხელოვნებით."</p>
          <p className=' pr-20 text-end text-sm'><i>ნიკა კეშელავა</i></p>
        </div>
        {/* teacher image */}
        <img className='  teacherImg w-52 rounded-full' src="/teacher_img1.jpg" alt="img of teacher" />
      </main>
    </>
  )
}

export default AboutUs