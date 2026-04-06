import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchComponent } from "./search/search.component";
import { ImageGridComponent } from "./image-grid/image-grid.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchComponent, ImageGridComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'meme-finder-ui';
}
