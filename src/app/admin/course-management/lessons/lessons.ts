import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { LucideAngularModule, Filter, Download, Search, CheckCircle2, XCircle, UploadCloud } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { SignalService } from '../../../services/signal/signal-service';
import { ICourse } from '../../../utilities/interfaces';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CourseService } from '../../../services/course/course-service';
import { ConfirmModal } from '../../../shared/modals/confirm-modal/confirm-modal';
import { Moduleservice } from '../../../services/module/moduleservice';
import { Lessonservice } from '../../../services/lesson/lessonservice';


@Component({
  selector: 'app-lessons',
  imports: [ReactiveFormsModule, CommonModule, LucideAngularModule, RouterModule, MatButtonModule, MatMenuModule, MatIconModule, ConfirmModal],
  templateUrl: './lessons.html',
  styleUrl: './lessons.css',
})
export class Lessons {
  readonly Filter = Filter;
    readonly Download = Download;
    readonly Search = Search;
    readonly CheckCircle2 = CheckCircle2;
    readonly XCircle = XCircle;
    readonly UploadCloud = UploadCloud;
    totalCount = 0;
    trades$ : any
    selectedId : string = "";

    lessons : Array<any> = [];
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
    lessonService = inject(Lessonservice);
    signalService = inject(SignalService);
    change = inject(ChangeDetectorRef)
    showActivateModal : boolean = false;
    showSuccessModal : boolean = false;
    showDeactivateModal : boolean = false;
    showDeactivateSuccessModal : boolean = false;
    router = inject(Router)
    activatedRoute = inject(ActivatedRoute)
    courseId = "";
    moduleId = "";
    constructor(){}
    


    ngOnInit(): void {
        this.courseId = String(this.activatedRoute.snapshot.paramMap.get('courseId'));
        this.moduleId = String(this.activatedRoute.snapshot.paramMap.get("moduleId"));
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

    loadCourse(){
        this.lessonService.fetchLesson().subscribe((res : any)=> {
            // this.signalService.setCourse(res.data);
            // console.log(res.data);
            // this.courses = this.signalService.courses();
            this.lessons = res.data;
            // console.log(this.courses);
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
        this.lessonService.activateLesson(payload).subscribe((res : any)=> {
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
        this.lessonService.deactivateLesson(payload).subscribe((res : any)=> {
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

    routeToCreateLesson(){
      this.router.navigateByUrl(`/app/course-management/${this.courseId}/${this.moduleId}/create-lesson`)
    }
}
