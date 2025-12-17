import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import BusyIndicator from "sap/ui/core/BusyIndicator";

/**
 * @namespace testfiorifirst.controller
 */
export default class VATManagementReport extends Controller {

    private oViewModel: JSONModel;

    public onInit(): void {
        // Initialize view model
        this.oViewModel = new JSONModel({
            items: [],
            filters: {
                taxDateFrom: null,
                taxDateTo: null,
                postingDateFrom: null,
                postingDateTo: null,
                bpFrom: "",
                bpTo: "",
                vatGroup: "",
                month: new Date().getMonth() + 1,
                year: new Date().getFullYear(),
                branch: "ALL",
                status: "New",
                reportType: 0, // 0 = Purchase, 1 = Sale
                isAverage: false,
                isOverdue: false,
                isUndue: false,
                isSubmit: false
            },
            summary: {
                totalDocAmount: "0.00",
                totalVatAmount: "0.00",
                docClaim: "0.00",
                vatClaim: "0.00"
            },
            busy: false
        });

        this.getView()?.setModel(this.oViewModel);
    }

    /**
     * Load button click handler
     */
    public async onLoad(): Promise<void> {
        try {
            BusyIndicator.show(0);

            const filters = this.oViewModel.getProperty("/filters");
            
            // ============================================
            // TODO: เปลี่ยนจาก Mock Data เป็น API Call
            // ============================================
            const data = await this._fetchVATData(filters);
            
            // Set data to model
            this.oViewModel.setProperty("/items", data.items);
            this._calculateSummary(data.items);

            MessageToast.show(`Loaded ${data.items.length} records`);

        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
            MessageBox.error("Failed to load data: " + errorMessage);
        } finally {
            BusyIndicator.hide();
        }
    }

    /**
     * Fetch VAT data - สามารถเปลี่ยนเป็น API call ได้ง่าย
     * @param filters - Filter parameters
     * @returns Promise with VAT data
     */
    private async _fetchVATData(filters: object): Promise<{ items: VATItem[] }> {
        // ============================================
        // MOCK DATA - เปลี่ยนเป็น API Call ตรงนี้
        // ============================================
        
        // Option 1: Mock Data (ใช้ตอนนี้)
        return this._getMockData();

        // Option 2: Service Layer API (uncomment เมื่อพร้อม)
        // return this._callServiceLayer(filters);

        // Option 3: Custom API Endpoint (uncomment เมื่อพร้อม)
        // return this._callCustomAPI(filters);
    }

    /**
     * Mock Data สำหรับ testing
     */
    private _getMockData(): { items: VATItem[] } {
        const mockItems: VATItem[] = [
            {
                selected: false,
                rowNum: 1,
                trNo: 12345,
                docNo: "INV-2024-001",
                taxDate: "2024-12-01",
                postingDate: "2024-12-01",
                cardCode: "V001",
                cardName: "บริษัท ทดสอบ จำกัด",
                alternativeName: "",
                bpBranch: "00000",
                bpTaxId: "1234567890123",
                docAmt: 10000.00,
                vatAmt: 700.00,
                docAvgAmt: 0,
                vatAvgAmt: 0,
                origin: "A/P Invoice",
                originNo: "18",
                branchCode: "00001",
                status: "New",
                vatCode: "IV7",
                rate: 7,
                category: "I"
            },
            {
                selected: false,
                rowNum: 2,
                trNo: 12346,
                docNo: "INV-2024-002",
                taxDate: "2024-12-05",
                postingDate: "2024-12-05",
                cardCode: "V002",
                cardName: "บริษัท ABC จำกัด",
                alternativeName: "ABC Co., Ltd.",
                bpBranch: "00001",
                bpTaxId: "9876543210123",
                docAmt: 5000.00,
                vatAmt: 350.00,
                docAvgAmt: 0,
                vatAvgAmt: 0,
                origin: "A/P Invoice",
                originNo: "18",
                branchCode: "00001",
                status: "New",
                vatCode: "IV7",
                rate: 7,
                category: "I"
            },
            {
                selected: false,
                rowNum: 3,
                trNo: 12347,
                docNo: "INV-2024-003",
                taxDate: "2024-12-10",
                postingDate: "2024-12-10",
                cardCode: "V003",
                cardName: "หจก. ทดสอบระบบ",
                alternativeName: "",
                bpBranch: "00000",
                bpTaxId: "5555555555555",
                docAmt: 8500.00,
                vatAmt: 595.00,
                docAvgAmt: 0,
                vatAvgAmt: 0,
                origin: "A/P Credit Memo",
                originNo: "19",
                branchCode: "00001",
                status: "Printed",
                vatCode: "IV7",
                rate: 7,
                category: "I"
            },
            {
                selected: false,
                rowNum: 4,
                trNo: 12348,
                docNo: "INV-2024-004",
                taxDate: "2024-12-12",
                postingDate: "2024-12-12",
                cardCode: "V004",
                cardName: "บริษัท XYZ จำกัด (มหาชน)",
                alternativeName: "XYZ PCL",
                bpBranch: "00002",
                bpTaxId: "1111111111111",
                docAmt: 25000.00,
                vatAmt: 1750.00,
                docAvgAmt: 0,
                vatAvgAmt: 0,
                origin: "A/P Invoice",
                originNo: "18",
                branchCode: "00001",
                status: "New",
                vatCode: "IV7",
                rate: 7,
                category: "I"
            },
            {
                selected: false,
                rowNum: 5,
                trNo: 12349,
                docNo: "INV-2024-005",
                taxDate: "2024-12-15",
                postingDate: "2024-12-15",
                cardCode: "V005",
                cardName: "ร้าน สมชาย พาณิชย์",
                alternativeName: "",
                bpBranch: "00000",
                bpTaxId: "3333333333333",
                docAmt: 3200.00,
                vatAmt: 224.00,
                docAvgAmt: 0,
                vatAvgAmt: 0,
                origin: "Journal Entry",
                originNo: "30",
                branchCode: "00001",
                status: "New",
                vatCode: "IV7",
                rate: 7,
                category: "I"
            }
        ];

        return { items: mockItems };
    }

    /**
     * Service Layer API Call (Template)
     * Uncomment และแก้ไขเมื่อพร้อมใช้งาน
     */
    /*
    private async _callServiceLayer(filters: object): Promise<{ items: VATItem[] }> {
        const serviceLayerUrl = "https://your-server:50000/b1s/v1";
        
        // Build query parameters
        const queryParams = this._buildQueryParams(filters);
        
        const response = await fetch(`${serviceLayerUrl}/SQLQueries('VATManagementReport')/List?${queryParams}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "B1S-CaseInsensitive": "true"
            },
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        return { items: this._mapServiceLayerResponse(result.value) };
    }
    */

    /**
     * Custom API Call (Template)
     * Uncomment และแก้ไขเมื่อพร้อมใช้งาน
     */
    /*
    private async _callCustomAPI(filters: object): Promise<{ items: VATItem[] }> {
        const apiUrl = "/api/vat/management-report";
        
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(filters)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return await response.json();
    }
    */

    /**
     * Calculate summary totals
     */
    private _calculateSummary(items: VATItem[]): void {
        let totalDoc = 0;
        let totalVat = 0;
        let docClaim = 0;
        let vatClaim = 0;

        items.forEach((item: VATItem) => {
            totalDoc += item.docAmt || 0;
            totalVat += item.vatAmt || 0;
            
            if (item.selected) {
                docClaim += item.docAmt || 0;
                vatClaim += item.vatAmt || 0;
            }
        });

        this.oViewModel.setProperty("/summary/totalDocAmount", this._formatNumber(totalDoc));
        this.oViewModel.setProperty("/summary/totalVatAmount", this._formatNumber(totalVat));
        this.oViewModel.setProperty("/summary/docClaim", this._formatNumber(docClaim));
        this.oViewModel.setProperty("/summary/vatClaim", this._formatNumber(vatClaim));
    }

    /**
     * Format number with 2 decimal places
     */
    private _formatNumber(value: number): string {
        return value.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    /**
     * Row selection handler
     */
    public onRowSelect(): void {
        const items = this.oViewModel.getProperty("/items") as VATItem[];
        this._calculateSummary(items);
    }

    /**
     * Select All button handler
     */
    public onSelectAll(): void {
        const items = this.oViewModel.getProperty("/items") as VATItem[];
        items.forEach((item: VATItem) => item.selected = true);
        this.oViewModel.setProperty("/items", items);
        this._calculateSummary(items);
        MessageToast.show("Selected all rows");
    }

    /**
     * Deselect All button handler
     */
    public onDeselectAll(): void {
        const items = this.oViewModel.getProperty("/items") as VATItem[];
        items.forEach((item: VATItem) => item.selected = false);
        this.oViewModel.setProperty("/items", items);
        this._calculateSummary(items);
        MessageToast.show("Deselected all rows");
    }

    /**
     * Print button handler
     */
    public onPrint(): void {
        const items = this.oViewModel.getProperty("/items") as VATItem[];
        const selectedItems = items.filter((item: VATItem) => item.selected);
        
        if (selectedItems.length === 0) {
            MessageBox.warning("Please select at least 1 row.");
            return;
        }

        // TODO: Implement print logic
        MessageToast.show(`Printing ${selectedItems.length} selected records...`);
    }

    /**
     * Preview button handler
     */
    public onPreview(): void {
        const items = this.oViewModel.getProperty("/items") as VATItem[];
        const selectedItems = items.filter((item: VATItem) => item.selected);
        
        if (selectedItems.length === 0) {
            MessageBox.warning("Please select at least 1 row.");
            return;
        }

        // TODO: Implement preview logic
        MessageToast.show(`Previewing ${selectedItems.length} selected records...`);
    }
}

/**
 * VAT Item Interface
 */
interface VATItem {
    selected: boolean;
    rowNum: number;
    trNo: number;
    docNo: string;
    taxDate: string;
    postingDate: string;
    cardCode: string;
    cardName: string;
    alternativeName: string;
    bpBranch: string;
    bpTaxId: string;
    docAmt: number;
    vatAmt: number;
    docAvgAmt: number;
    vatAvgAmt: number;
    origin: string;
    originNo: string;
    branchCode: string;
    status: string;
    vatCode: string;
    rate: number;
    category: string;
}