import { Schema, model } from 'mongoose';

export interface IWaste {
  wasteId: string;
  totalWeight: number;
  collectionCompany: string;
  owner: string;
  status: 'Pending' | 'Recycled';
}

const WasteSchema = new Schema<IWaste>({
  wasteId:             { type: String, required: true, unique: true },
  totalWeight:         { type: Number, required: true },
  collectionCompany:   { type: String, required: true },
  owner:               { type: String, required: true },
  status:              { type: String, enum: ['Pending', 'Recycled'], default: 'Pending' }
});

export default model<IWaste>('Waste', WasteSchema);