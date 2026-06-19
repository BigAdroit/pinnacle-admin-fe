import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { LucideAngularModule, Filter, Download, Search, CheckCircle2, XCircle, UploadCloud, X } from 'lucide-angular';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { SignalService } from '../../../services/signal/signal-service';
import { ICourse } from '../../../utilities/interfaces';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { ConfirmModal } from '../../../shared/modals/confirm-modal/confirm-modal';
import { CourseService } from '../../../services/course/course-service';



@Component({
  selector: 'app-course-list',
  imports: [ReactiveFormsModule, CommonModule, LucideAngularModule, RouterModule, MatButtonModule, MatMenuModule, MatIconModule, ConfirmModal],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList implements OnInit {

   readonly Filter = Filter;
    readonly Download = Download;
    readonly Search = Search;
    readonly CheckCircle2 = CheckCircle2;
    readonly XCircle = XCircle;
    readonly UploadCloud = UploadCloud;
    totalCount = 0;
    trades$ : any
    selectedId : string = "";

    courses : Array<ICourse> = [];
    isWin : boolean = false;
    isLosses : boolean = false;
    // tradeService = inject(TradeService);
    searchControl = new FormControl('');
    filterParams = {
        pageSize : 10,
        pageIndex : 1,
        isProfit : '',
        search : ''
    }
    courseService = inject(CourseService);
    signalService = inject(SignalService);
    router = inject(Router)
    change = inject(ChangeDetectorRef)
    showActivateModal : boolean = false;
    showSuccessModal : boolean = false;
    showDeactivateModal : boolean = false;
    showDeactivateSuccessModal : boolean = false;
    constructor(){}
    


    ngOnInit(): void {
        this.loadCourse();
        this.searchControl.valueChanges
      .pipe(
        debounceTime(500),           // wait 500ms after last keystroke
        distinctUntilChanged()       // only emit if value changed
      )
      .subscribe(searchTerm => {
        this.applySearch(searchTerm);
      });

      
    }

    applySearch(term : any){
        this.filterParams.search = term;
        this.filterParams.pageIndex = 1;
    }

    openModules(data : any){
        this.router.navigateByUrl(`/app/course-management/${data.id}/modules`)
    }

    loadCourse(){
        this.courseService.fetchCourse().subscribe((res : any)=> {
            this.signalService.setCourse(res.data);
            // console.log(res.data);
            this.courses = this.signalService.courses();
            // this.cohorts = res.data;
            console.log(this.courses);
            this.change.detectChanges()
        })
    }

    openModalActivateModal(id : string){
        this.selectedId = id;
        this.showActivateModal = true;
    }

    openModalDeactivateModal(id : string){
        this.selectedId = id;
        this.showDeactivateModal = true;
    }

    ActivateCohort(){
        // this.showSuccessModal = true;
        this.showActivateModal = false;
        const payload = {
            id : this.selectedId
        }
        this.courseService.activateCourse(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                this.showSuccessModal = true;
            }
        });
    }

    DeactivateCohort(){
        this.showDeactivateModal = true;
        const payload = {
            id : this.selectedId
        }
        this.courseService.deactivateCourse(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                this.showDeactivateSuccessModal = true;
            }
        });
    }

    get showingMin() {
        return this.totalCount === 0 ? 0 : (this.filterParams.pageIndex - 1) * this.filterParams.pageSize + 1;
    }

    get showingMax() {
        return Math.min(this.filterParams.pageIndex * this.filterParams.pageSize, this.totalCount);
    }

    nextPage() {
        if (this.filterParams.pageIndex * this.filterParams.pageSize < this.totalCount) {
            this.filterParams.pageIndex++;
        }
    }

    prevPage() {
        if (this.filterParams.pageIndex > 1) {
            this.filterParams.pageIndex--;
        }
    }

}
