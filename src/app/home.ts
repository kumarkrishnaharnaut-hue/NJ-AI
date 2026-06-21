import {ChangeDetectionStrategy, Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {ReactiveFormsModule, FormControl} from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ReactiveFormsModule],
  template: `
    <div class="flex flex-col h-full bg-slate-950">
        <div class="flex-1 p-4 space-y-4 overflow-y-auto">
            <div class="flex">
                <div class="bg-slate-800 text-slate-100 rounded-2xl rounded-bl-none px-4 py-3 shadow-md">नमस्ते! मैं NJ हूँ। मैं आपकी कैसे मदद कर सकता हूँ?</div>
            </div>
        </div>
        <div class="p-4 border-t border-slate-800 flex gap-2 bg-slate-950">
            <input 
              [formControl]="messageControl"
              class="flex-1 bg-slate-900 rounded-full px-4 py-3 text-slate-100 placeholder:text-slate-500 border border-slate-700 outline-none focus:border-amber-500" 
              placeholder="मेसेज लिखें...">
            <button class="bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-full p-3 shadow-lg shadow-amber-900/20">
                <mat-icon>mic</mat-icon>
            </button>
        </div>
    </div>
  `
})
export class Home {
  messageControl = new FormControl('');
}
