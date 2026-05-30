<!-- @author Chiraag Rokade <chiraagrokade@gmail.com> -->
<!-- HEADER -->
<?php
include 'assets/header.php'
?>
<!-- HEADER -->

<!-- MAIN -->
<section class="aaaaF">
  <div class="text-center">
    <h2 class="aaaaH">Contact Us</h2>
  </div>
  <div class="container ">
    <!-- GMAP -->
    <div class="aaaaS">
      <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15134.280410745301!2d73.9233115!3d18.5031221!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xc8cca330e1fdb6f0!2sRoshni%20Paramedical%20Institute!5e0!3m2!1sen!2sin!4v1644793321946!5m2!1sen!2sin" width="1200" height="800" style="border:0;" allowfullscreen="" loading="lazy" class="embed-responsive-item" aria-hidden="false"></iframe>
    </div>
  </div>
</section>
<section class="aaaaG">
  <div class="text-center">
    <h3 class="aaaaM">Any queries</h3>
  </div>
  <div class="container aaaaY">
    <div class="overlay">
      <section class="mb-4">
        <div class="row">
          <!--Grid column-->
          <div class="col-md-9 mb-md-0 mb-5">
            <form id="contact-form" name="contact-form" action="mail.php" method="POST">
              <!--Grid row-->
              <div class="row">
                <!--Grid column-->
                <div class="col-md-6">
                  <div class="md-form mb-0">
                    <label for="name" class="aaaaI">Your name</label>
                    <input type="text" id="name" name="name" class="form-control">
                  </div>
                </div>
                <!--Grid column-->
                <div class="col-md-6">
                  <div class="md-form mb-0">
                    <label for="email" class="aaaaI">Your email</label>
                    <input type="text" id="email" name="email" class="form-control">
                  </div>
                </div>
              </div>
              <!--Grid row-->
              <div class="row">
                <div class="col-md-12">
                  <div class="md-form mb-0">
                    <label for="subject" class="aaaaI">Subject</label>
                    <input type="text" id="subject" name="subject" class="form-control">
                  </div>
                </div>
              </div>
              <!--Grid row-->
              <div class="row">
                <!--Grid column-->
                <div class="col-md-12">
                  <div class="md-form">
                    <label for="message" class="aaaaI">Your message</label>
                    <textarea type="text" id="message" name="message" rows="2" class="form-control md-textarea"></textarea>
                  </div>
                </div>
              </div>
            </form>
            <div class="text-center text-md-left" style="margin-top: 1rem;">
              <a class="btn aaaaT" onclick="document.getElementById('contact-form').submit();">Send</a>
            </div>
            <div class="status"></div>
          </div>
          <!--Grid column-->
          <div class="col-md-3 text-center">
            <ul class="list-unstyled mb-0">
              <li><i class="fas fa-map-marker-alt fa-2x"></i>
                <p class="aaaaI">106A, 2nd Floor, Maharashtra Electronics Corporation, below Samsung Mobile Service Centre, Hadapsar, Solapur - Pune Hwy, Pune, Maharashtra 411028, Pune, Maharashtra 411028</p>
              </li>
              <li><i class="fas fa-phone mt-4 fa-2x"></i>
                <p class="aaaaI">+91 9209099971 / 8686897474 </p>
              </li>
              <li><i class="fas fa-envelope mt-4 fa-2x"></i>
                <p class="aaaaI">roshniparame@gmail.com</p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</section>
<!-- MAIN -->

<!-- FOOTER -->
<?php
include 'assets/footer.php'
?>
<!-- FOOTER -->