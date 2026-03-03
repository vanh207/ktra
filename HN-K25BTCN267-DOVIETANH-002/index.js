let movie = [
  { id: 1, name: "Mưa đỏ", time: "20:12", price: 50000 },
  { id: 2, name: "mai", time: "12:22", price: 58000 },
  { id: 3, name: "hoạt hình", time: "22:52", price: 92000 },
  { id: 4, name: "anime", time: "02:32", price: 78000 },
  { id: 5, name: "siêu nhân", time: "09:26", price: 20000 },
];
let choice;
function addMovie() {
  let newID;
  do {
    newID = +prompt("nhập id phim");
    const chekid = movie.find((element) => {
      return element.id == newID;
    });
    if (chekid) {
      alert("id đã tồn tại");
    } else {
      break;
    }
  } while (1);
  let newName;
  do {
    newName = prompt("nhập tên phim");
    const chekid = movie.find((element) => {
      return element.name == newName;
    });
    if (chekid) {
      alert("Tên phim đã tồn tại");
    } else {
      break;
    }
  } while (1);

  let newTime = prom("nhập thời gian cho phim");
  let newPice;
  do {
    newPice = +prompt("nhập giá tiền phim");
    if (newPice > 0) {
      break;
    } else {
      alert("Hãy nhập giá tiền lớn hơn 0");
    }
  } while (1);

  movie.push({
    newID,
    newName,
    newTime,
    newPice,
  });
}

function deleteMovie() {
  let newName = prompt("Nhập tên phim cần xóa");
  const chekNameMovie = movie.findIndex((element) => {
    return element.name == newName;
  });
  let condition;
  if (chekNameMovie != -1) {
    condition = +prompt(
      `bạn có chắc chắn muôn xóa phim ${movie[chekNameMovie].name} này không (1. có || 0.Không)`,
    );
    movie.splice(1, movie[chekNameMovie].name);
    console.log("xóa thành công");
  }
}
function printMovie() {
  console.log(movie);
}
function updateMovie() {
  let newName = prompt("Nhập tên phim cần cập nhật");
  const chekNameMovie = movie.findIndex((element) => {
    return element.name == newName;
  });
  if (chekNameMovie != -1) {
    let nameUpdate = promt("Nhập tên mới");
    movie[chekNameMovie].name = nameUpdate;
  }
  let priceUpdate;
  do {
    priceUpdate = +promt("nhập giá mới");
    if (priceUpdate > 0) {
      break;
    } else {
      alert("Vui lòng nhập giá lớn hơn 0");
    }
  } while (1);
  movie[chekNameMovie].price = priceUpdate;
  let timeUpdate = promt("nhập thời gian mới");
  movie[chekNameMovie].time = timeUpdate;
  console.log("đã cập nhật tên phim");
  alert("đã cập nhật tên phim");
}
function searchMovie() {
  let choiceSearch;
  do {
    choiceSearch = +prompt(`==tìm phim theo==
                                1.tìm theo tên
                                2. tìm theo thời gian chiếu
                                3.thoát`);
    switch (choiceSearch) {
      case 1:
        let newName = +prompt("nhập tên phim cần tìm kiếm");
        const chekNameMovie = movie.findIndex((element) => {
          return element.name == newName;
        });
        if (chekNameMovie != -1) {
          console.log(movie[chekNameMovie]);
        } else {
          console.log("không tìm thấy tên phim");
        }
        break;
      case 2:
        let newTime = promt("nhập thời gian cần tìm kiếm");
        const checkTimeMovie = movie.findIndex((element) => {
          return element.time == newTime;
        });
        if (checkTimeMovie != -1) {
          console.log(movie[checkTimeMovie]);
        } else {
          console.log("Không tìm thấy phim theo thời gian");
        }
        break;
      default:
        break;
    }
  } while (choiceSearch != 3);
}
function filmFilter() {
  let timeFilter = prompt("Nhập thời gian phim cần lọc");
  const timeFilterFilm = movie.filter((element) => {
    return element.time == timeFilter;
  });
  if (timeFilterFilm != []) {
    console.log(timeFilterFilm);
  } else {
    console.log("không tìm thấy phim trong khoảng thời gian này");
  }
}
function sumPrice() {
  const sumPriceFilm = movie.reduce((befor, affter) => {
    return befor + affter.price;
  }, 0);
  console.log(`Tổng số tiền của vé phim hiện tại là ${sumPriceFilm}`);
}
function sortPrice() {
  do {
    let sortChoice = +prompt(`===sắp xếp===
                                1. sắp xếp tăng dần
                                2. sắp xếp giảm dần
                                3. thoát`);
    switch (sortChoice) {
      case 1:
        const increase = movie.sort((a, b) => {
          a.price - b.price;
        });
        console.log(increase);
        break;
      case 2:
        const graduallyDecrease = movie.sort((a, b) => {
          b.price - a.price;
        });
        console.log(graduallyDecrease);
        break;
      case 3:
        console.log("thoát thành công");
        break;
      default:
        console.log("lựa chọn không hợp lệ");
        break;
    }
  } while (sortChoice != 3);
}
function searchPriceRange() {
  let lowPrice = +promt("nhập khoảng giá thấp");
  let highPrice = +promt("Nhập khoảng giá cao");
  const searchPrice = movie.filter((element) => {
    return lowPrice <= element.price <= highPrice;
  });
  console.log(searchPrice);
}
do {
  choice = +prompt(`======Menu======
                    1. Thêm phim
                    2. Xóa Phim
                    3.Hiển thị phim
                    4.Cập nhật thông tin phim
                    5.tìm phim
                    6.Lọc phim theo thời gian chiếu
                    7.Tính tổng số tiền cho toàn bộ vé 
                    8.Sắp xếp phim theo giá
                    9.tìm kiếm theo khoảng giá
                    0.thoát`);
  switch (choice) {
    case 1:
      addMovie();
      break;
    case 2:
      deleteMovie();
      break;
    case 3:
      printMovie();
      break;
    case 4:
      updateMovie();
      break;
    case 5:
      searchMovie();
      break;
    case 6:
      filmFilter();
      break;
    case 7:
      sumPrice();
      break;
    case 8:
      sortPrice();
      break;
    case 9:
      searchPriceRange();
      break;
    case 0:
      break;
    default:
      console.log("lựa chọn không hợp lệ");
      break;
  }
} while (choice != 0);
