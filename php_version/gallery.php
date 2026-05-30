<!-- @author Chiraag Rokade <chiraagrokade@gmail.com> -->
<!-- HEADER -->
<?php
include 'assets/header.php'
?>
<!-- HEADER -->

<!-- MAIN -->
<section class="aaaaF">
  <div class="text-center">
    <h2 class="aaaaH">Gallery</h2>
  </div>
  <div class="container">
    <section class="aaaaU">
      <div class="container-lg">
        <div class="row gy-4 row-cols-1 row-cols-sm-2 row-cols-md-3">
          <div class="col">
            <img src="img/img/17.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/2.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/3.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/7.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/11.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/12.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/13.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/14.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/15.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/16.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/32.jpg" class="gallery-item" alt="gallery">
          </div>
          <div class="col">
            <img src="img/img/33.jpg" class="gallery-item" alt="gallery">
          </div>
        </div>
      </div>
    </section>

    <nav aria-label="Page navigation example ">
      <ul class="pagination justify-content-center">
        <li class="page-item"><a class="page-link" href="gallery.php">1</a></li>
        <li class="page-item"><a class="page-link" href="gallery_one.php">2</a></li>
        <li class="page-item"><a class="page-link" href="gallery_two.php">3</a></li>
        <li class="page-item">
          <a class="page-link" href="gallery_two.php" aria-label="Next">
            <span aria-hidden="true">&raquo;</span>
          </a>
        </li>
      </ul>
    </nav>
    <!-- Modal -->
    <div class="modal fade" id="gallery-modal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <!-- <h5 class="modal-title" id="exampleModalLabel">Modal title</h5> -->
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <img src="img/1.jpg" class="modal-img" alt="modal img">
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- MAIN -->

<!-- FOOTER -->
<?php
include 'assets/footer.php'
?>
<!-- FOOTER -->